'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import Link from 'next/link';
import { CameraView } from '@/components/CameraView';
import { ResultCard, PredictionResult } from '@/components/ResultCard';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { loadModel, predict, isModelLoaded, type PredictionResults } from '@/lib/model';

type CameraState = 'idle' | 'captured' | 'analyzing' | 'result';

export default function CameraPage() {
  const [state, setState] = useState<CameraState>('idle');
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [predictionResults, setPredictionResults] = useState<PredictionResults | null>(null);
  const [modelProgress, setModelProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [modelLoadComplete, setModelLoadComplete] = useState(isModelLoaded);

  // Track if model loading has started
  const modelLoadStarted = useRef(false);


  // Preload model on mount
  useEffect(() => {
    if (isModelLoaded() || modelLoadStarted.current) {
      return;
    }

    modelLoadStarted.current = true;

    loadModel((progress) => setModelProgress(progress))
      .then(() => {
        setModelLoadComplete(true);
      })
      .catch((err) => {
        console.error('Failed to load model:', err);
        setError('Failed to load AI model. Please refresh the page.');
        setModelLoadComplete(true);
      });
  }, []);

  // Handle image capture from camera
  const handleCapture = useCallback((imageData: string) => {
    setCapturedImage(imageData);
    setState('captured');
    setError(null);
  }, []);

  // Run identification on captured image
  const handleIdentify = useCallback(async () => {
    if (!capturedImage) return;

    setState('analyzing');
    setError(null);

    try {
      // Create a new Image object from the data URL
      // This avoids issues with the DOM ref being unmounted when state changes
      const img = new Image();
      img.crossOrigin = 'anonymous';

      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error('Failed to load image'));
        img.src = capturedImage;
      });

      // Run prediction
      const results = await predict(img);
      setPredictionResults(results);
      setState('result');
    } catch (err) {
      console.error('Prediction error:', err);
      setError('Failed to identify flower. Please try again.');
      setState('captured');
    }
  }, [capturedImage]);

  // Reset to camera view
  const handleRetake = useCallback(() => {
    setCapturedImage(null);
    setPredictionResults(null);
    setState('idle');
    setError(null);
  }, []);

  // Try another flower (same as retake)
  const handleTryAgain = useCallback(() => {
    handleRetake();
  }, [handleRetake]);

  // Show loading overlay while model is loading
  const showModelLoading = !modelLoadComplete;

  return (
    <div className="h-screen-dynamic w-full bg-black">
      {/* Model loading overlay */}
      {showModelLoading && (
        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black">
          <LoadingSpinner text="Loading AI model..." size="lg" />
          <div className="mt-4 w-48">
            <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-green-500 transition-all duration-300"
                style={{ width: `${modelProgress * 100}%` }}
              />
            </div>
            <p className="text-gray-400 text-xs mt-2 text-center">
              {(modelProgress * 100).toFixed(0)}% loaded
            </p>
          </div>
        </div>
      )}

      {/* Back button (when not in result view) */}
      {state !== 'result' && (
        <div className="absolute top-4 left-4 z-40">
          <Link
            href="/"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </Link>
        </div>
      )}

      {/* Error toast */}
      {error && (
        <div className="absolute top-4 left-4 right-4 z-50">
          <div className="bg-red-500 text-white px-4 py-3 rounded-xl text-sm text-center shadow-lg">
            {error}
          </div>
        </div>
      )}

      {/* Main content based on state */}
      {state === 'idle' && <CameraView onCapture={handleCapture} />}

      {state === 'captured' && capturedImage && (
        <div className="flex h-full flex-col">
          {/* Preview image */}
          <div className="flex-1 relative bg-black">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={capturedImage}
              alt="Captured flower"
              className="h-full w-full object-contain"
            />
          </div>

          {/* Action buttons */}
          <div className="flex gap-4 p-4 pb-safe-area-inset-bottom bg-black/90">
            <button
              onClick={handleRetake}
              className="flex-1 py-4 rounded-full bg-gray-700 text-white font-semibold text-lg hover:bg-gray-600 transition-colors"
            >
              Retake
            </button>
            <button
              onClick={handleIdentify}
              className="flex-1 py-4 rounded-full bg-green-600 text-white font-semibold text-lg hover:bg-green-700 transition-colors"
            >
              Identify
            </button>
          </div>
        </div>
      )}

      {state === 'analyzing' && (
        <div className="flex h-full items-center justify-center bg-black">
          <LoadingSpinner text="Analyzing flower..." size="lg" />
        </div>
      )}

      {state === 'result' && capturedImage && predictionResults && (
        <ResultCard
          imageSrc={capturedImage}
          predictions={predictionResults.predictions}
          entropy={predictionResults.entropy}
          normalizedEntropy={predictionResults.normalizedEntropy}
          margin={predictionResults.margin}
          onTryAgain={handleTryAgain}
        />
      )}
    </div>
  );
}
