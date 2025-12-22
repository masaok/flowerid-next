'use client';

import Image from 'next/image';
import { isValidDetection } from '@/lib/confidenceUtils';
import { NotRecognizedCard } from './NotRecognizedCard';
import { FlowerResultCard } from './FlowerResultCard';
import { PredictionsList, Prediction } from './PredictionsList';
import { UncertaintyMetrics } from './UncertaintyMetrics';
import { HowItWorksExplainer } from './HowItWorksExplainer';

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
export function ResultCard({
  imageSrc,
  predictions,
  entropy,
  normalizedEntropy,
  margin,
  onTryAgain,
}: ResultCardProps) {
  const topPrediction = predictions[0];
  const isConfident = topPrediction &&
    isValidDetection(topPrediction.confidence, normalizedEntropy, margin);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = imageSrc;
    link.download = `flower-${Date.now()}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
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
        {/* Download button overlay */}
        <button
          onClick={handleDownload}
          className="absolute bottom-3 right-3 p-2 bg-black/50 hover:bg-black/70 rounded-full text-white transition-colors"
          title="Download image"
          aria-label="Download image"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
        </button>
      </div>

      {/* Results section */}
      <div className="flex-1 overflow-y-auto p-4">
        {/* Conditional main result */}
        {!isConfident && topPrediction && (
          <NotRecognizedCard
            confidence={topPrediction.confidence}
            normalizedEntropy={normalizedEntropy}
            margin={margin}
          />
        )}

        {isConfident && topPrediction && (
          <FlowerResultCard
            label={topPrediction.label}
            confidence={topPrediction.confidence}
          />
        )}

        {/* All predictions */}
        <PredictionsList predictions={predictions as Prediction[]} />

        {/* Uncertainty metrics */}
        <UncertaintyMetrics
          entropy={entropy}
          normalizedEntropy={normalizedEntropy}
          margin={margin}
        />

        {/* How it works */}
        <HowItWorksExplainer />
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
