# Footer Implementation

## Objective
Create a professional, global footer component for TFT CoPilot with comprehensive navigation, resource links, and technical deployment metadata.

## Product Context

### Brand Positioning
- TFT companion app for the community
- Data-driven gaming resource
- SEO-optimized for TFT keywords
- Professional gaming aesthetic

### Footer Goals
- Provide comprehensive site navigation
- Link to key TFT resources
- Display technical metadata (version tracking)
- Include required legal information
- Reinforce SEO with keyword-rich links

## Requirements

### Core Content

#### Copyright
- Display "© [Year] TFT CoPilot" with current year
- Note: "TFT CoPilot isn't endorsed by Riot Games"

#### Technical Metadata Display
Display deployment information from API endpoints:

1. **Commit Hash** (first 7 characters)
   - Display format: "abc1234" (small, subtle)
   - Source: `/api/commit-hash` endpoint
   - Purpose: Version tracking for debugging

2. **Deployment ID** (first 9 characters, trimmed)
   - Display format: "123456789" (small, subtle)
   - Source: `/api/deployment-id` endpoint
   - Strip "dpl_" prefix if present
   - Purpose: Deployment tracking

### Footer Sections

#### Section 1: Game Data
Links to core TFT data:
- **Champions** → `/champions`
- **Items** → `/items`
- **Traits** → `/traits`
- **Augments** → `/augments`
- **Set 16 Info** → `/set-16`

#### Section 2: Tools & Guides
Links to player tools:
- **Team Comps** → `/comps`
- **Tier List** → `/tier-list`
- **Item Builder** → `/items/builder`
- **Meta Stats** → `/stats`
- **Beginner's Guide** → `/guides/beginners`

#### Section 3: Community
Links for community engagement:
- **Discord** → External Discord invite
- **Reddit** → /r/TeamfightTactics
- **Twitter/X** → @TFTCoPilot (or similar)
- **Patch Notes** → `/patches`
- **Submit Feedback** → `/feedback`

#### Section 4: About
Links about the site:
- **About TFT CoPilot** → `/about`
- **FAQ** → `/faq` or scroll to homepage FAQ
- **Contact** → `/contact`
- **Privacy Policy** → `/privacy`
- **Terms of Use** → `/terms`

### Riot Games Disclaimer

**IMPORTANT**: Include prominent disclaimer:

> "TFT CoPilot isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games, and all associated properties are trademarks or registered trademarks of Riot Games, Inc."

### Patch/Set Indicator
Display prominently:
- Current Set: "Set 16"
- Current Patch: "Patch 15.24"
- Last Updated: Date of last data update

### Social Links
- **Discord**: Community server
- **Twitter/X**: Updates and news
- **Reddit**: TFT subreddit
- **GitHub**: If open source (optional)

## Design Requirements

### Visual Aesthetic
- TFT gaming aesthetic (dark theme, subtle accents)
- Clean, organized, easy to scan
- Sufficient contrast for readability
- Not cluttered — breathing room
- Color scheme consistent with header

### Layout
- Multi-column layout on desktop
- Stacked sections on mobile
- Clear section headings
- Logical grouping of links
- Prominent disclaimer section

### Typography
- Section headers: Semi-bold, medium size
- Link text: Regular weight, readable
- Disclaimer: Slightly smaller, clear
- Metadata: Small, subtle, monospace

### Colors
- Background: Dark (#0f172a or #1e293b)
- Text: Light (#e2e8f0)
- Links: Subtle color, hover effects (gold accent)
- Disclaimer: Appropriately styled for visibility
- Borders/dividers: Subtle (#334155)

### Responsiveness
- Multi-column on desktop (4 columns)
- Reduced columns on tablet (2)
- Single column stacked on mobile
- Touch-friendly link spacing

## Technical Implementation

### Component Structure
```typescript
<Footer>
  <FooterMain>
    <FooterBrand>
      <Logo />
      <SiteName>TFT CoPilot</SiteName>
      <SetBadge>Set 16 • Patch 15.24</SetBadge>
    </FooterBrand>

    <FooterLinks>
      <FooterSection title="Game Data" links={gameDataLinks} />
      <FooterSection title="Tools & Guides" links={toolsLinks} />
      <FooterSection title="Community" links={communityLinks} />
      <FooterSection title="About" links={aboutLinks} />
    </FooterLinks>
  </FooterMain>

  <FooterDisclaimer>
    {riotDisclaimerText}
  </FooterDisclaimer>

  <FooterBottom>
    <Copyright />
    <SocialLinks />
    <TechnicalMetadata>
      <CommitHash />
      <DeploymentId />
    </TechnicalMetadata>
  </FooterBottom>
</Footer>
```

### API Integration
Fetch deployment metadata from API endpoints:

```typescript
// Fetch commit hash
const commitHashResponse = await fetch('/api/commit-hash');
const { commitHash } = await commitHashResponse.json();

// Fetch deployment ID
const deploymentIdResponse = await fetch('/api/deployment-id');
const { deploymentId } = await deploymentIdResponse.json();
```

### Error Handling
- Handle API failures gracefully
- Show "N/A" or hide if endpoints fail
- Don't break footer on API errors
- Log errors for debugging

### Data Fetching Strategy
Options:
1. **Server Component** (recommended): Fetch during SSR
2. **Client-side useEffect**: Fetch on mount
3. **Static generation**: If metadata known at build time

Recommendation: Server Component with error boundary

### Global Implementation
- Footer should be global to the entire site
- Implement as a layout component
- Ensure it works across all pages
- Consistent appearance everywhere

## Dependencies
- **IMPORTANT**: This subagent depends on `06-api-endpoints.md`
- API endpoints must be created first
- Coordinate for exact endpoint paths and response formats

## Deliverables
- Global footer component
- Footer section components
- API integration for metadata
- Link structure matching site architecture
- Riot Games disclaimer component
- TFT gaming aesthetic styling
- Responsive design
- Error handling for API calls
- Add to root layout for global presence

## Verification Checklist
- [ ] Footer appears on all pages
- [ ] All section links work correctly
- [ ] Commit hash displays (7 chars)
- [ ] Deployment ID displays (9 chars, "dpl_" trimmed)
- [ ] API error handling works gracefully
- [ ] Riot Games disclaimer is prominent
- [ ] Legal links are present
- [ ] Responsive design works
- [ ] TFT gaming aesthetic achieved
- [ ] Typography is readable
- [ ] Colors provide sufficient contrast
- [ ] Set/Patch indicator visible
