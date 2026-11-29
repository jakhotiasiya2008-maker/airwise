import React, { useState, useEffect, useCallback } from "react";
import { AirQualityReading, CityLocation } from "@/types/air-quality";
import { ArrowLeftRight, Loader2, RefreshCw } from "lucide-react";
import { logger } from "@/lib/logger";
import { APP_CONFIG } from "@/lib/constants/config";
import { CompareCityCard } from "./compare/CompareCityCard";

interface ComparisonItem {
  city: CityLocation;
  reading: AirQualityReading | null;
}

/**
 * Live metro comparison panel comparing AQI across major Indian cities
 * with on-demand refresh and graceful offline state.
 */
export const CompareCitiesView: React.FC = () => {
  const [comparisons, setComparisons] = useState<ComparisonItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);

  const fetchCompareData = useCallback(async () => {
    setIsLoading(true);
    setFetchError(null);
    try {
      const res = await fetch(`/api/compare?cities=${APP_CONFIG.defaults.compareMetros}`);
      if (res.ok) {
        const data = await res.json();
        setComparisons(data.comparisons || []);
      } else {
        setFetchError("Unable to retrieve metro comparisons. Please retry.");
      }
    } catch (err) {
      logger.warn("Failed to load comparisons:", err);
      setFetchError("Network error loading comparison data.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isOpen && comparisons.length === 0) {
      fetchCompareData();
    }
  }, [isOpen, comparisons.length, fetchCompareData]);

  return (
    <section
      aria-label="Compare Indian Metros"
      className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ArrowLeftRight className="w-4 h-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
          <h2 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            Compare Indian Metros (Live CPCB Data)
          </h2>
        </div>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
          aria-expanded={isOpen}
        >
          {isOpen ? "Hide Comparison" : "Compare Metros"}
        </button>
      </div>

      {isOpen && (
        <div
          role="region"
          aria-live="polite"
          className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3"
        >
          {isLoading ? (
            <div className="flex items-center justify-center p-6 text-sm text-slate-600 dark:text-slate-400 gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
              <span>Fetching live sensor data across Indian metros...</span>
            </div>
          ) : fetchError || comparisons.length === 0 ? (
            <div className="p-6 text-center text-xs text-slate-600 dark:text-slate-400 space-y-2">
              <p>
                {fetchError ||
                  "Comparison data currently unavailable. Check internet connection or retry."}
              </p>
              <button
                type="button"
                onClick={fetchCompareData}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 font-semibold"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Retry Loading</span>
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {comparisons.map(({ city, reading }) => (
                  <CompareCityCard key={city.id} city={city} reading={reading} />
                ))}
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 pt-1">
                <span>Direct real-time readings from Open-Meteo API</span>
                <button
                  type="button"
                  onClick={fetchCompareData}
                  className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 font-medium"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Refresh Metros</span>
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </section>
  );
};
