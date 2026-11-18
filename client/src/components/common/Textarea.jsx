import React, { forwardRef } from 'react';
import { AlertCircle } from 'lucide-react';

export const Textarea = forwardRef(function Textarea(
  {
    label,
    id,
    name,
    value,
    defaultValue,
    onChange,
    rows = 4,
    placeholder,
    helperText,
    error,
    disabled = false,
    required = false,
    maxLength,
    className = '',
    textareaClassName = '',
    ...props
  },
  ref
) {
  const inputId = id || name || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);
  const errorId = inputId ? `${inputId}-error` : undefined;
  const helperId = inputId ? `${inputId}-helper` : undefined;

  const currentLength = value ? String(value).length : 0;

  return (
    <div className={`w-full ${className}`}>
      <div className="flex items-center justify-between mb-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-xs font-semibold text-stone-700 uppercase tracking-wider"
          >
            {label}
            {required && <span className="text-red-500 ml-1" aria-hidden="true">*</span>}
          </label>
        )}
        {maxLength && (
          <span className="text-xs text-stone-400">
            {currentLength} / {maxLength}
          </span>
        )}
      </div>

      <div className="relative rounded-xl shadow-sm">
        <textarea
          ref={ref}
          id={inputId}
          name={name}
          rows={rows}
          value={value}
          defaultValue={defaultValue}
          onChange={onChange}
          disabled={disabled}
          required={required}
          maxLength={maxLength}
          placeholder={placeholder}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? errorId : helperText ? helperId : undefined}
          className={`w-full rounded-xl bg-white border text-sm text-stone-900 transition-colors placeholder:text-stone-400 p-3.5 
            ${
              error
                ? 'border-red-300 focus:border-red-500 focus:ring-1 focus:ring-red-500 text-red-900'
                : 'border-stone-300 focus:border-brand-500 focus:ring-1 focus:ring-brand-500'
            }
            ${disabled ? 'bg-stone-100 text-stone-400 cursor-not-allowed border-stone-200' : ''}
            ${textareaClassName}`}
          {...props}
        />
      </div>

      {error ? (
        <p id={errorId} className="mt-1.5 text-xs text-red-600 flex items-center gap-1 font-medium" role="alert">
          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
          <span>{error}</span>
        </p>
      ) : helperText ? (
        <p id={helperId} className="mt-1.5 text-xs text-stone-500">
          {helperText}
        </p>
      ) : null}
    </div>
  );
});

export default Textarea;
