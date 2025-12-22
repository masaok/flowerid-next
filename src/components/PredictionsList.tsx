import { Card } from './Card';
import { getFlowerInfo, getDisplayName } from '@/lib/flowers';

export interface Prediction {
  label: string;
  confidence: number;
}

interface PredictionsListProps {
  predictions: Prediction[];
}

/**
 * Displays all model predictions with confidence bars.
 */
export function PredictionsList({ predictions }: PredictionsListProps) {
  return (
    <Card>
      <h3 className="font-semibold text-gray-700 mb-3">All Predictions</h3>
      <div className="space-y-3">
        {predictions.map((pred, index) => {
          const info = getFlowerInfo(pred.label);
          const name = getDisplayName(pred.label);
          const medal = index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : null;

          return (
            <div key={pred.label} className="flex items-center gap-3">
              <span className="text-lg w-6 text-center">
                {medal || info?.emoji || '🌸'}
              </span>
              <div className="flex-1">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-700">{name}</span>
                  <span className="text-gray-500">
                    {(pred.confidence * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-green-400 transition-all duration-500"
                    style={{ width: `${pred.confidence * 100}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
