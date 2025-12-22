import { Card } from './Card';
import { getFlowerInfo, getDisplayName, FlowerInfo } from '@/lib/flowers';
import { getConfidenceColor, getConfidenceText } from '@/lib/confidenceUtils';

interface FlowerResultCardProps {
  label: string;
  confidence: number;
}

/**
 * Displays the identified flower with confidence and fun facts.
 * Only shown when the model is confident in its prediction.
 */
export function FlowerResultCard({ label, confidence }: FlowerResultCardProps) {
  const flowerInfo: FlowerInfo | null = getFlowerInfo(label);
  const displayName = getDisplayName(label);

  return (
    <Card elevated>
      <div className="flex items-center gap-3 mb-4">
        <span className="text-4xl">{flowerInfo?.emoji || '🌸'}</span>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{displayName}</h2>
          <p className="text-sm text-gray-500">{getConfidenceText(confidence)}</p>
        </div>
      </div>

      {/* Main confidence bar */}
      <div className="mb-4">
        <div className="flex justify-between text-sm mb-1">
          <span className="font-medium text-gray-700">Confidence</span>
          <span className="font-bold text-gray-900">
            {(confidence * 100).toFixed(1)}%
          </span>
        </div>
        <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
          <div
            className={`h-full ${getConfidenceColor(confidence)} transition-all duration-500`}
            style={{ width: `${confidence * 100}%` }}
          />
        </div>
      </div>

      {/* Flower description and fun fact */}
      {flowerInfo && (
        <div className="border-t pt-4 mt-4">
          <p className="text-gray-600 text-sm leading-relaxed">
            {flowerInfo.description}
          </p>
          <div className="mt-3 p-3 bg-green-50 rounded-xl">
            <p className="text-green-800 text-sm">
              <span className="font-semibold">Fun fact:</span> {flowerInfo.funFact}
            </p>
          </div>
        </div>
      )}
    </Card>
  );
}
