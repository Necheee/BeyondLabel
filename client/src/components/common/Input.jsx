import React, { forwardRef } from 'react';
import { AlertCircle } from 'lucide-react';

export const Input = forwardRef(function Input(
  {
    label,
    id,
    name,
    type = 'text',
    value,
    defaultValue,
    onChange,
    placeholder,
    helperText,
    error,
    disabled = false,
    required = false,
    leftIcon = null,
    rightIcon = null,
    className = '',
    inputClassName = '',
    ...props
  },
  ref
) {
  const inputId = id || name || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);
  const errorId = inputId ? `${inputId}-error` : undefined;
  const helperId = inputId ? `${inputId}-helper` : undefined;

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1.5"
        >
          {label}
          {required && <span className="text-red-500 ml-1" aria-hidden="true">*</span>}
        </label>
      )}

      <div className="relative rounded-xl shadow-sm">
        {leftIcon && (
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400">
            {leftIcon}
          </div>
        )}

        <input
          ref={ref}
          id={inputId}
          name={name}
          type={type}
          value={value}
          defaultValue={defaultValue}
          onChange={onChange}
          disabled={disabled}
          required={required}
          placeholder={placeholder}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? errorId : helperText ? helperId : undefined}
          className={`w-full rounded-xl bg-white border text-sm text-stone-900 transition-colors placeholder:text-stone-400 py-2.5 
            ${leftIcon ? 'pl-10' : 'pl-3.5'} 
            ${rightIcon || error ? 'pr-10' : 'pr-3.5'} 
            ${
              error
                ? 'border-red-300 focus:border-red-500 focus:ring-1 focus:ring-red-500 text-red-900'
                : 'border-stone-300 focus:border-brand-500 focus:ring-1 focus:ring-brand-500'
            }
            ${disabled ? 'bg-stone-100 text-stone-400 cursor-not-allowed border-stone-200' : ''}
            ${inputClassName}`}
          {...props}
        />

        {error && !rightIcon && (
          <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-red-500">
            <AlertCircle className="w-4 h-4" aria-hidden="true" />
          </div>
        )}

        {rightIcon && (
          <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-stone-400">
            {rightIcon}
          </div>
        )}
      </div>

      {error ? (
        <p id={errorId} className="mt-1.5 text-xs text-red-600 flex items-center gap-1 font-medium" role="alert">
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

export default Input;
