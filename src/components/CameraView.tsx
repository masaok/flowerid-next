'use client';

import { useEffect } from 'react';
import { useCamera } from '@/hooks/useCamera';
import { CaptureButton } from './CaptureButton';
import { LoadingSpinner } from './LoadingSpinner';

interface CameraViewProps {
  onCapture: (imageData: string) => void;
}

/**
 * Full-screen camera viewfinder with capture button.
 * Handles camera initialization and permission errors.
 */
export function CameraView({ onCapture }: CameraViewProps) {
  const { videoRef, canvasRef, isReady, error, startCamera, captureImage } =
    useCamera();

  // Start camera on mount
  useEffect(() => {
    startCamera();
  }, [startCamera]);

  // Circle guide is 256px (h-64 w-64), crop with 10% margin
  const CIRCLE_SIZE_CSS = 256;
  const MARGIN_PERCENT = 0.1;

  const handleCapture = () => {
    const imageData = captureImage(true, CIRCLE_SIZE_CSS, MARGIN_PERCENT);
    if (imageData) {
      onCapture(imageData);
    }
  };

  // Error state
  if (error) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-gray-900 p-6 text-center">
        <div className="rounded-2xl bg-gray-800 p-6 max-w-sm">
          <div className="text-4xl mb-4">📷</div>
          <h2 className="text-lg font-semibold text-white mb-2">
            Camera Access Required
          </h2>
          <p className="text-gray-400 text-sm mb-4">{error}</p>
          <button
            onClick={startCamera}
            className="px-4 py-2 bg-green-600 text-white rounded-full text-sm font-medium hover:bg-green-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-screen-dynamic w-full bg-black">
      {/* Hidden canvas for capturing frames */}
      <canvas ref={canvasRef} className="hidden" />

      {/* Video viewfinder */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="h-full w-full object-cover"
      />

      {/* Loading overlay */}
      {!isReady && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/80">
          <LoadingSpinner text="Starting camera..." size="lg" />
        </div>
      )}

      {/* Viewfinder overlay with target guide */}
      {isReady && (
        <div className="absolute inset-0 pointer-events-none">
          {/* Center guide circle */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-64 w-64 rounded-full border-2 border-white/30" />
          </div>

          {/* Instruction text */}
          <div className="absolute top-safe-area-inset-top pt-4 left-0 right-0 text-center">
            <p className="text-white text-sm font-medium bg-black/40 mx-auto px-4 py-2 rounded-full inline-block">
              Position flower in the circle
            </p>
          </div>
        </div>
      )}

      {/* Capture button */}
      <div className="absolute bottom-4 left-0 right-0 flex justify-center pb-safe-area-inset-bottom">
        <CaptureButton onClick={handleCapture} disabled={!isReady} />
      </div>
    </div>
  );
}
