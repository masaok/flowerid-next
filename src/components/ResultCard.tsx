'use client';

import Image from 'next/image';
import { getFlowerInfo, getDisplayName } from '@/lib/flowers';

export interface PredictionResult {
  label: string;
  confidence: number;
}

interface ResultCardProps {
  imageSrc: string;
  predictions: PredictionResult[];
  /** Shannon entropy (0 = certain, ~2.3 = maximum uncertainty for 5 classes) */
  entropy: number;
  /** Normalized entropy (0-1 scale) */
  normalizedEntropy: number;
  /** Gap between top-1 and top-2 confidence */
  margin: number;
  onTryAgain: () => void;
}

/**
 * Card displaying the flower identification results.
 * Shows captured image, top prediction, confidence bars, and flower info.
 */
// Minimum confidence threshold to consider a valid flower detection
const CONFIDENCE_THRESHOLD = 0.5;

export function ResultCard({ imageSrc, predictions, entropy, normalizedEntropy, margin, onTryAgain }: ResultCardProps) {
  const topPrediction = predictions[0];
  const isConfident = topPrediction && topPrediction.confidence >= CONFIDENCE_THRESHOLD;
  const flowerInfo = isConfident ? getFlowerInfo(topPrediction.label) : null;
  const displayName = isConfident ? getDisplayName(topPrediction.label) : 'Unknown';

  // Determine confidence level for styling
  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.8) return 'bg-green-500';
    if (confidence >= 0.5) return 'bg-yellow-500';
    return 'bg-orange-500';
  };

  const getConfidenceText = (confidence: number) => {
    if (confidence >= 0.8) return 'High confidence';
    if (confidence >= 0.5) return 'Medium confidence';
    return 'Low confidence';
  };

  return (
    <div className="flex flex-col h-screen-dynamic bg-gray-50">
      {/* Captured image */}
      <div className="relative aspect-square w-full bg-black">
        <Image
          src={imageSrc}
          alt="Captured flower"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Results section */}
      <div className="flex-1 overflow-y-auto p-4">
        {/* Not recognized state */}
        {!isConfident && (
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-4">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-4xl">🤔</span>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  Not Recognized
                </h2>
                <p className="text-sm text-gray-500">
                  This doesn&apos;t look like a flower I know
                </p>
              </div>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              Try taking a clearer photo of a daisy, dandelion, rose, sunflower, or tulip.
              Make sure the flower is centered and well-lit.
            </p>
          </div>
        )}

        {/* Primary result - only show when confident */}
        {isConfident && topPrediction && (
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-4">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-4xl">{flowerInfo?.emoji || '🌸'}</span>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  {displayName}
                </h2>
                <p className="text-sm text-gray-500">
                  {getConfidenceText(topPrediction.confidence)}
                </p>
              </div>
            </div>

            {/* Main confidence bar */}
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-1">
                <span className="font-medium text-gray-700">Confidence</span>
                <span className="font-bold text-gray-900">
                  {(topPrediction.confidence * 100).toFixed(1)}%
                </span>
              </div>
              <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full ${getConfidenceColor(topPrediction.confidence)} transition-all duration-500`}
                  style={{ width: `${topPrediction.confidence * 100}%` }}
                />
              </div>
            </div>

            {/* Flower description */}
            {flowerInfo && (
              <div className="border-t pt-4 mt-4">
                <p className="text-gray-600 text-sm leading-relaxed">
                  {flowerInfo.description}
                </p>
                <div className="mt-3 p-3 bg-green-50 rounded-xl">
                  <p className="text-green-800 text-sm">
                    <span className="font-semibold">Fun fact:</span>{' '}
                    {flowerInfo.funFact}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* All predictions */}
        <div className="bg-white rounded-2xl shadow p-4 mb-4">
          <h3 className="font-semibold text-gray-700 mb-3">All Predictions</h3>
          <div className="space-y-3">
            {predictions.map((pred, index) => {
              const info = getFlowerInfo(pred.label);
              const name = getDisplayName(pred.label);
              return (
                <div key={pred.label} className="flex items-center gap-3">
                  <span className="text-lg w-6 text-center">
                    {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : info?.emoji || '🌸'}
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
        </div>

        {/* Uncertainty metrics */}
        <div className="bg-white rounded-2xl shadow p-4 mb-4">
          <h3 className="font-semibold text-gray-700 mb-3">Model Confidence</h3>
          <div className="space-y-4">
            {/* Certainty bar (inverse of normalized entropy) */}
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Certainty</span>
                <span className={`font-medium ${normalizedEntropy < 0.3 ? 'text-green-600' : normalizedEntropy < 0.6 ? 'text-yellow-600' : 'text-red-600'}`}>
                  {((1 - normalizedEntropy) * 100).toFixed(0)}%
                </span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 ${normalizedEntropy < 0.3 ? 'bg-green-500' : normalizedEntropy < 0.6 ? 'bg-yellow-500' : 'bg-red-500'}`}
                  style={{ width: `${(1 - normalizedEntropy) * 100}%` }}
                />
              </div>
              <p className="text-xs text-gray-400 mt-1">
                {normalizedEntropy < 0.3 ? 'Model is confident in its prediction' : normalizedEntropy < 0.6 ? 'Model has some uncertainty' : 'Model is guessing'}
              </p>
            </div>

            {/* Decision margin */}
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Decision Margin</span>
                <span className={`font-medium ${margin > 0.5 ? 'text-green-600' : margin > 0.2 ? 'text-yellow-600' : 'text-red-600'}`}>
                  {(margin * 100).toFixed(1)}%
                </span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 ${margin > 0.5 ? 'bg-green-500' : margin > 0.2 ? 'bg-yellow-500' : 'bg-red-500'}`}
                  style={{ width: `${margin * 100}%` }}
                />
              </div>
              <p className="text-xs text-gray-400 mt-1">
                Gap between top two predictions
              </p>
            </div>

            {/* Raw entropy value */}
            <div className="pt-2 border-t border-gray-100">
              <p className="text-xs text-gray-400">
                Entropy: {entropy.toFixed(3)} / {Math.log2(5).toFixed(3)} bits
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Action button */}
      <div className="p-4 pb-safe-area-inset-bottom bg-white border-t">
        <button
          onClick={onTryAgain}
          className="w-full py-4 bg-green-600 text-white rounded-full font-semibold text-lg hover:bg-green-700 active:scale-[0.98] transition-all"
        >
          Try Another Flower
        </button>
      </div>
    </div>
  );
}
