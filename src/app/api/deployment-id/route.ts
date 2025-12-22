import { NextResponse } from 'next/server';

export async function GET() {
  try {
    let deploymentId = 'unknown';

    // Try Vercel first (automatic env var)
    if (process.env.VERCEL_DEPLOYMENT_ID) {
      let id = process.env.VERCEL_DEPLOYMENT_ID;
      // Strip "dpl_" prefix if present
      if (id.startsWith('dpl_')) {
        id = id.substring(4);
      }
      deploymentId = id.substring(0, 9);
    }
    // Try custom env var fallback
    else if (process.env.DEPLOYMENT_ID) {
      deploymentId = process.env.DEPLOYMENT_ID.substring(0, 9);
    }
    // Fallback for development
    else if (process.env.NODE_ENV === 'development') {
      deploymentId = 'dev-local';
    }

    return NextResponse.json(
      { deploymentId },
      {
        headers: {
          'Cache-Control': 'public, max-age=3600',
        },
      }
    );
  } catch (error) {
    console.error('Error fetching deployment ID:', error);
    return NextResponse.json(
      { deploymentId: 'error', error: 'Failed to fetch deployment ID' },
      { status: 500 }
    );
  }
}
