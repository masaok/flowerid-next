'use client';

import { useEffect, useState } from 'react';

interface BuildInfo {
  commitHash: string;
  deploymentId: string;
}

/**
 * Footer component that displays build/deployment metadata.
 * Fetches commit hash and deployment ID from API endpoints.
 */
export function Footer() {
  const [buildInfo, setBuildInfo] = useState<BuildInfo>({
    commitHash: '...',
    deploymentId: '...',
  });

  useEffect(() => {
    async function fetchBuildInfo() {
      try {
        const [commitRes, deployRes] = await Promise.all([
          fetch('/api/commit-hash'),
          fetch('/api/deployment-id'),
        ]);

        const [commitData, deployData] = await Promise.all([
          commitRes.json(),
          deployRes.json(),
        ]);

        setBuildInfo({
          commitHash: commitData.commitHash || 'unknown',
          deploymentId: deployData.deploymentId || 'unknown',
        });
      } catch (error) {
        console.error('Failed to fetch build info:', error);
        setBuildInfo({
          commitHash: 'error',
          deploymentId: 'error',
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
        commit: {buildInfo.commitHash} | deploy: {buildInfo.deploymentId}
      </p>
    </footer>
  );
}
