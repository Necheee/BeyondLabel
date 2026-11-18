import React from 'react';

const variantClasses = {
  default: 'bg-stone-100 text-stone-700 border-stone-200',
  brand: 'bg-brand-50 text-brand-800 border-brand-200',
  support: 'bg-support-light text-support-dark border-support-border',
  allies: 'bg-allies-light text-allies-dark border-allies-border',
  learning: 'bg-learning-light text-learning-dark border-learning-border',
  success: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  warning: 'bg-amber-50 text-amber-800 border-amber-200',
  danger: 'bg-red-50 text-red-800 border-red-200',
  outline: 'bg-transparent text-stone-600 border-stone-300',
};

const dotColors = {
  default: 'bg-stone-400',
  brand: 'bg-brand-600',
  support: 'bg-support',
  allies: 'bg-allies',
  learning: 'bg-learning',
  success: 'bg-emerald-500',
  warning: 'bg-amber-500',
  danger: 'bg-red-500',
  outline: 'bg-stone-400',
};

export function Badge({
  children,
  variant = 'default',
  size = 'sm',
  dot = false,
  className = '',
  ...props
}) {
  const selectedVariant = variantClasses[variant] || variantClasses.default;
  const dotColor = dotColors[variant] || dotColors.default;
  const sizeClass = size === 'md' ? 'px-2.5 py-1 text-xs' : 'px-2 py-0.5 text-[11px]';

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-semibold rounded-full border ${selectedVariant} ${sizeClass} ${className}`}
      {...props}
    >
      {dot && <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} aria-hidden="true" />}
      <span>{children}</span>
    </span>
  );
}

export default Badge;
