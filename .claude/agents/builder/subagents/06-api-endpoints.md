# API Endpoints Implementation

## Objective
Create two API endpoints that return deployment metadata (commit hash and deployment ID) for display in the TFT CoPilot footer.

## Product Context
These are technical infrastructure endpoints used for:
- Version tracking across deployments
- Debugging and support
- Build verification
- Deployment monitoring

## Requirements

### Endpoint 1: Commit Hash API
Create an API endpoint that returns the first 7 characters of the current Git commit hash.

**Route**: `/api/commit-hash`

**Response Format** (JSON):
```json
{
  "commitHash": "abc1234"
}
```

**Implementation Requirements**:
- Extract commit hash from Git repository
- Return only first 7 characters
- Handle cases where Git information is not available

**Environment Variable Priority**:
1. `VERCEL_GIT_COMMIT_SHA` - Automatically set by Vercel during deployment
2. `COMMIT_SHA` - Custom env var fallback for other platforms
3. Development fallback - Run `git rev-parse HEAD` to get real commit hash

### Endpoint 2: Deployment ID API
Create an API endpoint that returns the first 9 characters of the deployment ID (with "dpl_" prefix trimmed if present).

**Route**: `/api/deployment-id`

**Response Format** (JSON):
```json
{
  "deploymentId": "123456789"
}
```

**Implementation Requirements**:
- Extract deployment ID from Vercel environment
- Strip "dpl_" prefix if present
- Return only first 9 characters
- Handle cases where deployment ID is not available

**Environment Variable Priority**:
1. `VERCEL_DEPLOYMENT_ID` - Automatically set by Vercel (format: "dpl_XXXXXXXXXXXXX")
2. `DEPLOYMENT_ID` - Custom env var fallback for other platforms
3. Development fallback - Return "dev-local"

### Error Handling
Both endpoints should:
- Return appropriate HTTP status codes
  - 200 for success
  - 500 for server errors
- Handle missing data gracefully (return "unknown" or specific error)
- Log errors appropriately
- Never expose sensitive information

### Response Headers
- `Cache-Control: public, max-age=3600`
- Content-Type: application/json

## Technical Implementation

### Next.js API Route Structure
```typescript
// /app/api/commit-hash/route.ts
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
```

```typescript
// /app/api/deployment-id/route.ts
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
```

### Development Mode Handling
In development mode, the endpoints should:
- **Commit hash**: Run `git rev-parse HEAD` to get the actual commit hash, falling back to "dev-mode" if git command fails
- **Deployment ID**: Return "dev-local"
- Still function properly for testing

## Testing

### Manual Testing
```bash
# Test commit hash endpoint
curl http://localhost:3000/api/commit-hash
# Expected in dev: {"commitHash":"abc1234"} (actual git hash)
# Expected on Vercel: {"commitHash":"abc1234"}

# Test deployment ID endpoint
curl http://localhost:3000/api/deployment-id
# Expected in dev: {"deploymentId":"dev-local"}
# Expected on Vercel: {"deploymentId":"123456789"}
```

### Required Environment Variables

**Vercel** (automatic):
- `VERCEL_GIT_COMMIT_SHA` - Full commit SHA
- `VERCEL_DEPLOYMENT_ID` - Deployment identifier (dpl_xxx)

**Development**:
- `NODE_ENV` - Set to "development"

## Deliverables
- `/api/commit-hash` endpoint
- `/api/deployment-id` endpoint
- Error handling and fallbacks
- Response caching headers

## Dependencies
- **Used By**: Footer subagent (`05-footer.md`) depends on these API endpoints

## Verification Checklist
- [ ] `/api/commit-hash` returns 7-char hash
- [ ] `/api/commit-hash` returns real git hash in development mode
- [ ] `/api/deployment-id` returns 9-char ID (dpl_ stripped)
- [ ] Works correctly on Vercel
- [ ] Handles missing env vars gracefully
- [ ] Returns appropriate error responses
- [ ] Caching headers set correctly
- [ ] Development mode returns appropriate values
- [ ] No sensitive data exposed
- [ ] Error logging implemented
