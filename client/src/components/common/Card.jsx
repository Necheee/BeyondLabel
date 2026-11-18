import React from 'react';

const spaceAccents = {
  support: 'border-t-4 border-t-support',
  allies: 'border-t-4 border-t-allies',
  learning: 'border-t-4 border-t-learning',
  brand: 'border-t-4 border-t-brand-700',
  none: '',
};

export function Card({
  children,
  className = '',
  hoverable = false,
  spaceAccent = 'none',
  onClick,
  ...props
}) {
  const accentClass = spaceAccents[spaceAccent] || '';
  const hoverClass = hoverable
    ? 'hover:shadow-elevated hover:-translate-y-0.5 transition-all duration-200 cursor-pointer'
    : 'shadow-soft';

  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-2xl border border-stone-200/80 overflow-hidden ${accentClass} ${hoverClass} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className = '', title, subtitle, action }) {
  return (
    <div className={`p-5 sm:p-6 border-b border-stone-100 flex items-start justify-between gap-4 ${className}`}>
      <div>
        {title && <h3 className="font-bold text-lg text-stone-900 leading-snug">{title}</h3>}
        {subtitle && <p className="text-xs sm:text-sm text-stone-500 mt-1">{subtitle}</p>}
        {children}
      </div>
      {action && <div className="flex-shrink-0">{action}</div>}
    </div>
  );
}

export function CardBody({ children, className = '' }) {
  return <div className={`p-5 sm:p-6 ${className}`}>{children}</div>;
}

export function CardFooter({ children, className = '' }) {
  return (
    <div className={`p-4 sm:p-6 bg-stone-50/70 border-t border-stone-100 flex items-center justify-between gap-3 text-sm ${className}`}>
      {children}
    </div>
  );
}

export default Card;
