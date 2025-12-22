import { NextResponse } from 'next/server';
import { execFileSync } from 'child_process';

export async function GET() {
  try {
    let commitHash = 'unknown';

    // Try Vercel first (automatic env var)
    if (process.env.VERCEL_GIT_COMMIT_SHA) {
      commitHash = process.env.VERCEL_GIT_COMMIT_SHA.substring(0, 7);
    }
    // Try custom env var fallback
    else if (process.env.COMMIT_SHA) {
      commitHash = process.env.COMMIT_SHA.substring(0, 7);
    }
    // Fallback for development - read from git directly
    else if (process.env.NODE_ENV === 'development') {
      try {
        // Using execFileSync is safe here - no user input, fixed command
        const gitHash = execFileSync('git', ['rev-parse', 'HEAD'], {
          encoding: 'utf-8'
        }).trim();
        commitHash = gitHash.substring(0, 7);
      } catch {
        commitHash = 'dev-mode';
      }
    }

    return NextResponse.json(
      { commitHash },
      {
        headers: {
          'Cache-Control': 'public, max-age=3600',
        },
      }
    );
  } catch (error) {
    console.error('Error fetching commit hash:', error);
    return NextResponse.json(
      { commitHash: 'error', error: 'Failed to fetch commit hash' },
      { status: 500 }
    );
  }
}
