'use client';

import { useEffect, useState } from 'react';

interface BuildInfo {
  commitHash: string;
  deploymentId: string;
  modelVersion: string;
}

/**
 * Footer component that displays build/deployment metadata.
 * Fetches commit hash, deployment ID, and model version.
 */
export function Footer() {
  const [buildInfo, setBuildInfo] = useState<BuildInfo>({
    commitHash: '...',
    deploymentId: '...',
    modelVersion: '...',
  });

  useEffect(() => {
    async function fetchBuildInfo() {
      try {
        const [commitRes, deployRes, modelRes] = await Promise.all([
          fetch('/api/commit-hash'),
          fetch('/api/deployment-id'),
          fetch('/tfjs_model/version.json'),
        ]);

        const [commitData, deployData, modelData] = await Promise.all([
          commitRes.json(),
          deployRes.json(),
          modelRes.json(),
        ]);

        setBuildInfo({
          commitHash: commitData.commitHash || 'unknown',
          deploymentId: deployData.deploymentId || 'unknown',
          modelVersion: modelData.version || 'unknown',
        });
      } catch (error) {
        console.error('Failed to fetch build info:', error);
        setBuildInfo({
          commitHash: 'error',
          deploymentId: 'error',
          modelVersion: 'error',
        });
      }
    }

    fetchBuildInfo();
  }, []);

  return (
    <footer className="py-6 text-center">
      <p className="text-sm text-gray-400">
        Powered by AI - Works offline
      </p>
      <p className="mt-2 text-xs text-gray-300 font-mono">
        model: v{buildInfo.modelVersion} | commit: {buildInfo.commitHash} | deploy: {buildInfo.deploymentId}
      </p>
    </footer>
  );
}
