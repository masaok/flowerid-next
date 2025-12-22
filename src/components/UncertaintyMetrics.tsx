import { Card } from './Card';
import { ProgressBar } from './ProgressBar';
import {
  getCertaintyColor,
  getCertaintyTextColor,
  getCertaintyText,
  getMarginColor,
  getMarginTextColor,
} from '@/lib/confidenceUtils';

interface UncertaintyMetricsProps {
  entropy: number;
  normalizedEntropy: number;
  margin: number;
}

/**
 * Displays model uncertainty metrics: certainty (entropy) and decision margin.
 */
export function UncertaintyMetrics({ entropy, normalizedEntropy, margin }: UncertaintyMetricsProps) {
  const certaintyValue = 1 - normalizedEntropy;

  return (
    <Card>
      <h3 className="font-semibold text-gray-700 mb-3">Model Confidence</h3>
      <div className="space-y-4">
        {/* Certainty bar (inverse of normalized entropy) */}
        <ProgressBar
          label="Certainty"
          value={certaintyValue}
          colorClass={getCertaintyColor(normalizedEntropy)}
          textColorClass={getCertaintyTextColor(normalizedEntropy)}
          formatValue={(v) => `${(v * 100).toFixed(0)}%`}
          description={getCertaintyText(normalizedEntropy)}
        />

        {/* Decision margin */}
        <ProgressBar
          label="Decision Margin"
          value={margin}
          colorClass={getMarginColor(margin)}
          textColorClass={getMarginTextColor(margin)}
          description="Gap between top two predictions"
        />

        {/* Raw entropy value */}
        <div className="pt-2 border-t border-gray-100">
          <p className="text-xs text-gray-400">
            Entropy: {entropy.toFixed(3)} / {Math.log2(5).toFixed(3)} bits
          </p>
        </div>
      </div>
    </Card>
  );
}
