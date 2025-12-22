import { Card } from './Card';
import { getDetectionCriteria } from '@/lib/confidenceUtils';

interface NotRecognizedCardProps {
  confidence: number;
  normalizedEntropy: number;
  margin: number;
}

/**
 * Displayed when the model doesn't confidently recognize a flower.
 * Shows which detection criteria passed/failed.
 */
export function NotRecognizedCard({ confidence, normalizedEntropy, margin }: NotRecognizedCardProps) {
  const criteria = getDetectionCriteria(confidence, normalizedEntropy, margin);

  return (
    <Card elevated>
      <div className="flex items-center gap-3 mb-4">
        <span className="text-4xl">🤔</span>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Not Recognized</h2>
          <p className="text-sm text-gray-500">
            This doesn&apos;t look like a flower I know
          </p>
        </div>
      </div>
      <p className="text-gray-600 text-sm leading-relaxed">
        Try taking a clearer photo of a daisy, dandelion, rose, sunflower, or tulip.
        Make sure the flower is centered and well-lit.
      </p>

      {/* Detection criteria badges */}
      <div className="mt-3 pt-3 border-t border-gray-100">
        <p className="text-xs text-gray-400 mb-1">Detection criteria:</p>
        <div className="flex flex-wrap gap-2 text-xs">
          <CriteriaBadge label="Confidence" passed={criteria.confidence} />
          <CriteriaBadge label="Certainty" passed={criteria.certainty} />
          <CriteriaBadge label="Margin" passed={criteria.margin} />
        </div>
      </div>
    </Card>
  );
}

function CriteriaBadge({ label, passed }: { label: string; passed: boolean }) {
  const colorClass = passed
    ? 'bg-green-100 text-green-700'
    : 'bg-red-100 text-red-700';

  return (
    <span className={`px-2 py-1 rounded ${colorClass}`}>
      {label} {passed ? '✓' : '✗'}
    </span>
  );
}
