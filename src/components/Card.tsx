import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  /** Use larger shadow for primary cards */
  elevated?: boolean;
  className?: string;
}

/**
 * Consistent card wrapper with rounded corners and shadow.
 */
export function Card({ children, elevated = false, className = '' }: CardProps) {
  const shadowClass = elevated ? 'shadow-lg' : 'shadow';
  const paddingClass = elevated ? 'p-6' : 'p-4';

  return (
    <div className={`bg-white rounded-2xl ${shadowClass} ${paddingClass} mb-4 ${className}`}>
      {children}
    </div>
  );
}
