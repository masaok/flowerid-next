interface ProgressBarProps {
  /** Label shown on the left */
  label: string;
  /** Value as a decimal (0-1) */
  value: number;
  /** Color class for the filled portion (e.g., 'bg-green-500') */
  colorClass: string;
  /** Optional text color class for the value */
  textColorClass?: string;
  /** Height variant */
  size?: 'sm' | 'md' | 'lg';
  /** Format the displayed value */
  formatValue?: (value: number) => string;
  /** Optional description text below the bar */
  description?: string;
}

/**
 * Reusable progress bar with label and optional description.
 */
export function ProgressBar({
  label,
  value,
  colorClass,
  textColorClass = 'text-gray-900',
  size = 'md',
  formatValue = (v) => `${(v * 100).toFixed(1)}%`,
  description,
}: ProgressBarProps) {
  const heightClass = {
    sm: 'h-1.5',
    md: 'h-2',
    lg: 'h-3',
  }[size];

  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-600">{label}</span>
        <span className={`font-medium ${textColorClass}`}>{formatValue(value)}</span>
      </div>
      <div className={`${heightClass} bg-gray-100 rounded-full overflow-hidden`}>
        <div
          className={`h-full ${colorClass} transition-all duration-500`}
          style={{ width: `${Math.min(value * 100, 100)}%` }}
        />
      </div>
      {description && (
        <p className="text-xs text-gray-400 mt-1">{description}</p>
      )}
    </div>
  );
}
