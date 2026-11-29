import React from "react";
import { Sparkles } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";

interface GuidanceCardDetailsProps {
  whyThisMatters: string;
  expectedImpact: string;
}

/**
 * Expandable drawer displaying transparent reasoning and expected health impact.
 */
export const GuidanceCardDetails: React.FC<GuidanceCardDetailsProps> = ({
  whyThisMatters,
  expectedImpact,
}) => {
  const { t } = useLanguage();

  return (
    <div className="space-y-2 pt-1 text-slate-700 dark:text-slate-300 animate-in fade-in duration-150">
      {/* Why This Matters */}
      <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
        <span className="block font-bold text-slate-900 dark:text-slate-100 text-[11px] uppercase tracking-wider mb-1">
          {t.cards.whyThisMatters}:
        </span>
        <p className="text-xs leading-relaxed">{whyThisMatters}</p>
      </div>

      {/* Expected Impact */}
      <div className="p-2.5 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200/60 dark:border-emerald-800/60 text-emerald-950 dark:text-emerald-200">
        <span className="block font-bold text-emerald-900 dark:text-emerald-300 text-[11px] uppercase tracking-wider mb-1 flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
          {t.cards.expectedImpact}:
        </span>
        <p className="text-xs leading-relaxed">{expectedImpact}</p>
      </div>
    </div>
  );
};
