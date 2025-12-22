import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-green-50 to-white">
      {/* Hero section */}
      <main className="flex flex-1 flex-col items-center justify-center px-6 text-center">
        {/* Logo/Icon */}
        <div className="mb-6 text-7xl">🌸</div>

        {/* Title */}
        <h1 className="mb-3 text-4xl font-bold tracking-tight text-gray-900">
          Flower Identifier
        </h1>

        {/* Subtitle */}
        <p className="mb-8 max-w-xs text-lg text-gray-600">
          Take a photo to identify any flower using AI
        </p>

        {/* CTA Button */}
        <Link
          href="/camera"
          className="flex h-14 items-center justify-center gap-2 rounded-full bg-green-600 px-8 text-lg font-semibold text-white shadow-lg transition-all hover:bg-green-700 hover:shadow-xl active:scale-[0.98]"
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
              d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          Open Camera
        </Link>

        {/* Features list */}
        <div className="mt-12 grid max-w-sm gap-4">
          <div className="flex items-center gap-3 text-left">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-xl">
              🌼
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">5 Flower Types</h3>
              <p className="text-sm text-gray-500">
                Daisy, Dandelion, Rose, Sunflower, Tulip
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-left">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-xl">
              🧠
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">AI Powered</h3>
              <p className="text-sm text-gray-500">
                Uses TensorFlow.js machine learning
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-left">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-xl">
              📱
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Works Offline</h3>
              <p className="text-sm text-gray-500">
                Model runs entirely in your browser
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center">
        <p className="text-sm text-gray-400">
          Powered by AI - Works offline
        </p>
      </footer>
    </div>
  );
}
