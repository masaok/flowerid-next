'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

export interface UseCameraReturn {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  isReady: boolean;
  error: string | null;
  startCamera: () => Promise<void>;
  stopCamera: () => void;
  captureImage: (
    cropToCircle?: boolean,
    circleSizeCss?: number,
    marginPercent?: number
  ) => string | null;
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
   * Optionally crops to a center square matching the viewfinder circle.
   *
   * @param cropToCircle - If true, crops to the circle guide area + margin
   * @param circleSizeCss - The CSS size of the circle guide in pixels (default 256)
   * @param marginPercent - Extra margin around circle as percentage (default 0.1 = 10%)
   */
  const captureImage = useCallback(
    (
      cropToCircle: boolean = false,
      circleSizeCss: number = 256,
      marginPercent: number = 0.1
    ): string | null => {
      const video = videoRef.current;
      const canvas = canvasRef.current;

      if (!video || !canvas || !isReady) {
        return null;
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        return null;
      }

      if (!cropToCircle) {
        // Full frame capture
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      } else {
        // Calculate crop region based on object-cover behavior
        const videoW = video.videoWidth;
        const videoH = video.videoHeight;
        const displayW = video.clientWidth;
        const displayH = video.clientHeight;

        // object-cover scales to cover the container while maintaining aspect ratio
        const videoAspect = videoW / videoH;
        const displayAspect = displayW / displayH;

        // Calculate scale factor based on which dimension fills the display
        const scale =
          videoAspect > displayAspect
            ? videoH / displayH // Video wider - height matches
            : videoW / displayW; // Video taller - width matches

        // Circle size in video pixels (with margin)
        const circleSizeWithMargin = circleSizeCss * (1 + marginPercent);
        const cropSizeVideo = circleSizeWithMargin * scale;

        // Center of the crop region in video coordinates
        const centerX = videoW / 2;
        const centerY = videoH / 2;

        // Crop region bounds
        const cropX = Math.max(0, centerX - cropSizeVideo / 2);
        const cropY = Math.max(0, centerY - cropSizeVideo / 2);
        const cropW = Math.min(cropSizeVideo, videoW - cropX);
        const cropH = Math.min(cropSizeVideo, videoH - cropY);

        // Output as square
        const outputSize = Math.round(cropSizeVideo);
        canvas.width = outputSize;
        canvas.height = outputSize;

        ctx.drawImage(
          video,
          cropX,
          cropY,
          cropW,
          cropH,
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
