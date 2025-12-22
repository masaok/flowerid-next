'use client';

interface CaptureButtonProps {
  onClick: () => void;
  disabled?: boolean;
}

/**
 * Large circular capture button for taking photos.
 * Positioned at bottom center of the screen.
 */
export function CaptureButton({ onClick, disabled = false }: CaptureButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        h-[72px] w-[72px] rounded-full
        bg-white shadow-lg
        border-4 border-gray-200
        transition-all duration-150
        active:scale-95 active:shadow-md
        disabled:opacity-50 disabled:cursor-not-allowed
        focus:outline-none focus:ring-4 focus:ring-green-500/50
        flex items-center justify-center
      `}
      aria-label="Take photo"
    >
      {/* Inner circle */}
      <div className="h-14 w-14 rounded-full bg-green-500" />
    </button>
  );
}
