import React from 'react';
import { Info, CheckCircle2, AlertTriangle, AlertCircle, X } from 'lucide-react';

const alertStyles = {
  info: {
    container: 'bg-blue-50 border-blue-200 text-blue-900',
    icon: <Info className="w-5 h-5 text-blue-600 flex-shrink-0" />,
    closeBtn: 'text-blue-500 hover:text-blue-800 hover:bg-blue-100',
  },
  success: {
    container: 'bg-emerald-50 border-emerald-200 text-emerald-900',
    icon: <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />,
    closeBtn: 'text-emerald-500 hover:text-emerald-800 hover:bg-emerald-100',
  },
  warning: {
    container: 'bg-amber-50 border-amber-200 text-amber-900',
    icon: <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0" />,
    closeBtn: 'text-amber-500 hover:text-amber-800 hover:bg-amber-100',
  },
  error: {
    container: 'bg-red-50 border-red-200 text-red-900',
    icon: <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />,
    closeBtn: 'text-red-500 hover:text-red-800 hover:bg-red-100',
  },
};

export function Alert({
  type = 'info',
  title,
  children,
  onDismiss,
  className = '',
}) {
  const currentStyle = alertStyles[type] || alertStyles.info;

  return (
    <div
      role="alert"
      className={`rounded-xl border p-4 flex items-start gap-3 text-sm ${currentStyle.container} ${className}`}
    >
      <div className="mt-0.5">{currentStyle.icon}</div>
      <div className="flex-1">
        {title && <h4 className="font-semibold text-sm leading-snug mb-1">{title}</h4>}
        <div className="text-xs sm:text-sm leading-relaxed opacity-95">{children}</div>
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          className={`p-1 rounded-lg transition-colors cursor-pointer ${currentStyle.closeBtn}`}
          aria-label="Dismiss alert"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

export default Alert;
