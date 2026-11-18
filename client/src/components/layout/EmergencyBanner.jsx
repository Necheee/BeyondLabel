import React, { useState } from 'react';
import { PhoneCall, ShieldAlert, ChevronDown, ChevronUp } from 'lucide-react';

export function EmergencyBanner() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <aside
      aria-label="Emergency Crisis Support"
      className="bg-stone-900 text-stone-100 border-b border-stone-800 text-xs py-2 px-4 transition-all"
    >
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center justify-center p-1 rounded bg-red-950 text-red-400 border border-red-800/80">
            <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
          <span className="font-semibold text-stone-200">In immediate danger or crisis?</span>
          <span className="text-stone-400 hidden md:inline">You are not alone. Confidential help is available right now.</span>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="tel:112"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-red-600 hover:bg-red-700 text-white font-bold transition-colors shadow-sm"
          >
            <PhoneCall className="w-3 h-3" />
            <span>Call 112 (Nigeria Emergency)</span>
          </a>

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-stone-400 hover:text-white flex items-center gap-1 text-[11px] underline-offset-2 hover:underline cursor-pointer"
            aria-expanded={isExpanded}
          >
            <span>{isExpanded ? 'Hide' : 'More crisis lines'}</span>
            {isExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="max-w-6xl mx-auto mt-2 pt-2 border-t border-stone-800/80 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-[11px] text-stone-300 animate-slide-down">
          <div className="p-2 rounded bg-stone-800/50 border border-stone-700/50">
            <div className="font-semibold text-white">Nigeria Suicide Prevention Line</div>
            <div className="text-stone-400">0806 210 6493 / 0809 210 6493</div>
          </div>
          <div className="p-2 rounded bg-stone-800/50 border border-stone-700/50">
            <div className="font-semibold text-white">Lagos State Domestic & Sexual Violence Agency</div>
            <div className="text-stone-400">08000 333 333 (Toll Free)</div>
          </div>
          <div className="p-2 rounded bg-stone-800/50 border border-stone-700/50">
            <div className="font-semibold text-white">NAPTIP Human Trafficking Hotline</div>
            <div className="text-stone-400">0800 225 5627</div>
          </div>
        </div>
      )}
    </aside>
  );
}

export default EmergencyBanner;
