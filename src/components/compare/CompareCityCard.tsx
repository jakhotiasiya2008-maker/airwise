import React from "react";
import { AirQualityReading, CityLocation } from "@/types/air-quality";
import { getCpcbCategoryInfo } from "@/lib/cpcb/calculator";

interface CompareCityCardProps {
  city: CityLocation;
  reading: AirQualityReading | null;
}

/**
 * Individual city metrics card for the metro comparison grid.
 */
export const CompareCityCard: React.FC<CompareCityCardProps> = ({ city, reading }) => {
  if (!reading) {
    return (
      <div
        key={city.id}
        className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40"
      >
        <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300">{city.name}</h4>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Data currently unavailable
        </p>
      </div>
    );
  }

  const categoryInfo = getCpcbCategoryInfo(reading.cpcbCategory);

  return (
    <div
      key={city.id}
      className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 space-y-2"
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-slate-900 dark:text-white">{city.name}</span>
        <span
          className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${categoryInfo.bgClass} ${categoryInfo.colorClass} ${categoryInfo.borderClass}`}
        >
          {reading.cpcbCategory}
        </span>
      </div>
      <div className="flex items-baseline justify-between">
        <div>
          <span className="text-xl font-extrabold text-slate-900 dark:text-white">
            {reading.aqi}
          </span>
          <span className="text-[10px] text-slate-500 dark:text-slate-400 ml-1">CPCB AQI</span>
        </div>
        <div className="text-right text-[11px] text-slate-500 dark:text-slate-400">
          PM2.5: <strong className="text-slate-700 dark:text-slate-300">{reading.pm25}</strong>{" "}
          µg/m³
        </div>
      </div>
    </div>
  );
};
