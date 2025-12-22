'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

export interface UseCameraReturn {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  isReady: boolean;
  error: string | null;
  startCamera: () => Promise<void>;
  stopCamera: () => void;
  captureImage: (cropToCenter?: boolean) => string | null;
}

/**
 * Error messages for common camera issues
 */
const ERROR_MESSAGES: Record<string, string> = {
  NotAllowedError: 'Camera access denied. Please allow camera permissions in your browser settings.',
  NotFoundError: 'No camera found. Please connect a camera and try again.',
  NotReadableError: 'Camera is in use by another application. Please close other apps using the camera.',
  OverconstrainedError: 'Camera does not support the required settings.',
  SecurityError: 'Camera access blocked. This app requires HTTPS to use the camera.',
  AbortError: 'Camera access was interrupted. Please try again.',
  default: 'Failed to access camera. Please check permissions and try again.',
};

/**
 * Custom hook for camera access and image capture.
 * Handles permission requests, video streaming, and frame capture.
 */
export function useCamera(): UseCameraReturn {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Start the camera and begin streaming to video element
   */
  const startCamera = useCallback(async () => {
    setError(null);
    setIsReady(false);

    try {
      // Check if getUserMedia is supported
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error('Camera API not supported in this browser');
      }

      // Request camera access with back camera preference
      const constraints: MediaStreamConstraints = {
        video: {
          facingMode: 'environment', // Prefer back camera on mobile
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      };

      let stream: MediaStream;

      try {
        // First try with back camera
        stream = await navigator.mediaDevices.getUserMedia(constraints);
      } catch {
        // Fall back to any available camera
        console.log('Back camera not available, trying any camera...');
        stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: false,
        });
      }

      // Store stream reference for cleanup
      streamRef.current = stream;

      // Attach stream to video element
      if (videoRef.current) {
        videoRef.current.srcObject = stream;

        // Wait for video to be ready
        await new Promise<void>((resolve, reject) => {
          const video = videoRef.current!;

          const onLoadedMetadata = () => {
            video.removeEventListener('loadedmetadata', onLoadedMetadata);
            video.removeEventListener('error', onError);
            resolve();
          };

          const onError = () => {
            video.removeEventListener('loadedmetadata', onLoadedMetadata);
            video.removeEventListener('error', onError);
            reject(new Error('Failed to load video stream'));
          };

          video.addEventListener('loadedmetadata', onLoadedMetadata);
          video.addEventListener('error', onError);
        });

        // Start playing
        await videoRef.current.play();
        setIsReady(true);
      }
    } catch (err) {
      const errorName = (err as Error).name || 'default';
      const errorMessage =
        ERROR_MESSAGES[errorName] || ERROR_MESSAGES.default;
      console.error('Camera error:', err);
      setError(errorMessage);
      setIsReady(false);
    }
  }, []);

  /**
   * Stop the camera and release resources
   */
  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => {
        track.stop();
      });
      streamRef.current = null;
    }

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }

    setIsReady(false);
  }, []);

  /**
   * Capture the current video frame as a base64 data URL.
   * Optionally crops to a center square for the viewfinder circle.
   *
   * @param cropToCenter - If true, crops to center square (60% of smallest dimension)
   */
  const captureImage = useCallback(
    (cropToCenter: boolean = false): string | null => {
      const video = videoRef.current;
      const canvas = canvasRef.current;

      if (!video || !canvas || !isReady) {
        return null;
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        return null;
      }

      const videoW = video.videoWidth;
      const videoH = video.videoHeight;

      if (!cropToCenter) {
        // Full frame capture
        canvas.width = videoW;
        canvas.height = videoH;
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      } else {
        // Crop to center square - use 90% of the smallest dimension
        // This gives more context around the flower while still centering
        const minDimension = Math.min(videoW, videoH);
        const cropSize = Math.round(minDimension * 0.9);

        // Center the crop
        const cropX = Math.round((videoW - cropSize) / 2);
        const cropY = Math.round((videoH - cropSize) / 2);

        // Output at model input size for consistency
        const outputSize = 224;
        canvas.width = outputSize;
        canvas.height = outputSize;

        ctx.drawImage(
          video,
          cropX,
          cropY,
          cropSize,
          cropSize,
          0,
          0,
          outputSize,
          outputSize
        );
      }

      // Convert to data URL (JPEG for smaller size)
      return canvas.toDataURL('image/jpeg', 0.9);
    },
    [isReady]
  );

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, [stopCamera]);

  return {
    videoRef,
    canvasRef,
    isReady,
    error,
    startCamera,
    stopCamera,
    captureImage,
  };
}
