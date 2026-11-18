import React, { forwardRef } from 'react';
import { Loader2 } from 'lucide-react';

const variantClasses = {
  primary: 'bg-brand-700 hover:bg-brand-800 text-white shadow-sm border border-brand-800 focus-visible:ring-brand-500',
  secondary: 'bg-stone-100 hover:bg-stone-200 text-stone-800 border border-stone-200 focus-visible:ring-stone-400',
  outline: 'bg-transparent hover:bg-stone-50 text-stone-700 border border-stone-300 focus-visible:ring-stone-400',
  ghost: 'bg-transparent hover:bg-stone-100 text-stone-700 focus-visible:ring-stone-400',
  danger: 'bg-red-600 hover:bg-red-700 text-white shadow-sm border border-red-700 focus-visible:ring-red-500',
  support: 'bg-support hover:bg-support-hover text-white shadow-sm border border-support-dark focus-visible:ring-support',
  allies: 'bg-allies hover:bg-allies-hover text-white shadow-sm border border-allies-dark focus-visible:ring-allies',
  learning: 'bg-learning hover:bg-learning-hover text-white shadow-sm border border-learning-dark focus-visible:ring-learning',
};

const sizeClasses = {
  sm: 'px-3 py-1.5 text-xs font-medium rounded-lg gap-1.5',
  md: 'px-4 py-2 text-sm font-semibold rounded-xl gap-2',
  lg: 'px-5 py-2.5 text-base font-semibold rounded-xl gap-2.5',
};

export const Button = forwardRef(function Button(
  {
    children,
    type = 'button',
    variant = 'primary',
    size = 'md',
    className = '',
    disabled = false,
    loading = false,
    leftIcon = null,
    rightIcon = null,
    onClick,
    ...props
  },
  ref
) {
  const baseClasses =
    'inline-flex items-center justify-center transition-all duration-150 select-none active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none disabled:active:scale-100 cursor-pointer font-medium';

  const selectedVariant = variantClasses[variant] || variantClasses.primary;
  const selectedSize = sizeClasses[size] || sizeClasses.md;

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`${baseClasses} ${selectedVariant} ${selectedSize} ${className}`}
      {...props}
    >
      {loading ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
          <span>{children}</span>
          <span className="sr-only">Loading</span>
        </>
      ) : (
        <>
          {leftIcon && <span className="flex-shrink-0" aria-hidden="true">{leftIcon}</span>}
          <span>{children}</span>
          {rightIcon && <span className="flex-shrink-0" aria-hidden="true">{rightIcon}</span>}
        </>
      )}
    </button>
  );
});

export default Button;
