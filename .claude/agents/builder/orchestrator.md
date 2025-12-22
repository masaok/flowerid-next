# TFT CoPilot - Platform Builder Orchestrator

## Overview
This orchestrator coordinates the implementation of the TFT CoPilot platform by executing specialized subagents in the correct order, managing dependencies, and ensuring all requirements are met.

## Product Vision

### Core Product Statement
**TFT CoPilot is the ultimate Teamfight Tactics companion — providing TFT comps, team builds, stats, and tactics to help players climb the ranks.**

Our goal is to help TFT players find the best team comps, understand champion synergies, and make data-driven decisions to improve their gameplay.

### Strategic Positioning
This positioning establishes us as:
- **Data-driven TFT resource** — not generic gaming content
- **Comp builder and stats hub** — focused on actionable gameplay insights
- **Community-focused** — serving the TFT player community
- **SEO-optimized** — targeting high-value TFT keywords

### Target Keywords (5000+ monthly searches)
Primary keywords to target:
- tftcomp, tft, teamfight tactics
- lolchess, tft stat, tftactic, tftbuild
- mobalytics tft, tft mobalytics
- opgg tft, tft opgg
- tft team, tft tactic, tftguide

## Site Configuration
The site configuration is in `src/config/app.config.ts`:
- **Site Name**: TFT CoPilot
- **Domain**: tftcopilot.com
- **Tagline**: TFT Comps, Stats & Build Guide
- **Description**: Your Teamfight Tactics companion for TFT comps, team builds, stats, and tactics. Find the best TFT team comps and climb the ranks.

## Target Audiences

### Primary: Competitive TFT Players
- Ranked players looking to climb
- Players seeking meta comps and builds
- Stats-focused players who analyze performance

### Secondary: Casual TFT Players
- Players learning the game
- Those looking for easy-to-follow team comps
- Players wanting to understand champion synergies

### Tertiary: Content Creators & Streamers
- TFT streamers needing quick references
- Content creators researching comps
- Community contributors

## Execution Plan

### Phase 1: Foundation & Global Components
Execute these subagents in the following order:

#### 1. API Endpoints (MUST BE FIRST)
**Subagent**: `subagents/06-api-endpoints.md`
**Priority**: CRITICAL - Execute first
**Reason**: Footer component depends on these API endpoints
**Deliverables**:
- `/api/commit-hash` endpoint returning first 7 chars of commit hash
- `/api/deployment-id` endpoint returning first 9 chars of deployment ID
- Must work for both Vercel and AWS App Runner

**Verification**:
- Test both API endpoints return expected format
- Verify platform detection works
- Confirm error handling for missing data

---

#### 2. Header Component
**Subagent**: `subagents/04-header.md`
**Dependencies**: None
**Deliverables**:
- Global header with logo and site name (top left)
- Navigation: Comps, Champions, Items, Traits, Stats, Tier List (top right)
- Responsive design with mobile menu
- Gaming aesthetic with TFT-appropriate styling

**Verification**:
- Header appears on all pages
- All navigation links route correctly
- Mobile responsive behavior works
- Design matches TFT gaming aesthetic

---

#### 3. Footer Component
**Subagent**: `subagents/05-footer.md`
**Dependencies**: API Endpoints (06) must be completed first
**Deliverables**:
- Global footer with copyright
- Display commit hash (from API)
- Display deployment ID (from API)
- Footer navigation and resource links
- Responsive design

**Verification**:
- Footer appears on all pages
- Commit hash displays correctly (7 chars)
- Deployment ID displays correctly (9 chars, "dpl_" trimmed)
- API error handling works
- Professional gaming appearance

---

### Phase 2: Homepage Content

#### 4. Hero Section
**Subagent**: `subagents/01-hero-section.md`
**Dependencies**: Header must be complete
**Deliverables**:
- Compelling hero section with TFT CoPilot value proposition
- Clear articulation of features: comps, builds, stats
- CTAs for key features:
  - "Browse Comps" for comp database
  - "View Champions" for champion data
  - "Check Tier List" for meta analysis
- Gaming aesthetic matching TFT visual style

**Verification**:
- Hero displays properly on homepage
- CTA buttons route to appropriate destinations
- Design matches TFT gaming aesthetic
- Responsive across devices

---

#### 5. FAQ Section
**Subagent**: `subagents/07-faq-section.md`
**Dependencies**: None (but should be after hero for homepage flow)
**Deliverables**:
- FAQ accordion component at bottom of homepage
- 10-15 relevant FAQ items about TFT, comps, tier lists, gameplay
- Collapsible/expandable questions
- Gaming-appropriate styling
- Accessible keyboard navigation

**Verification**:
- FAQ displays at bottom of homepage (above footer)
- Accordion functionality works
- Content addresses player questions
- Accessible and responsive

---

### Phase 3: Content Pages & Quality Assurance

#### 6. 404 Scanner and Content Generator
**Subagent**: `subagents/08-404-scanner-content-generator.md`
**Dependencies**: All previous subagents must be complete
**Deliverables**:
- Automated site-wide scan for all 404 errors
- Comprehensive list of all broken links from:
  - Header navigation
  - Footer links
  - Internal page links
- **Ultrathink-powered content generation** for each 404 page:
  - Real, substantive TFT content (NOT placeholders)
  - Properly structured page layouts with header/footer integration
  - SEO-optimized content targeting TFT keywords
  - Appropriate CTAs and internal linking strategy
- Implementation of all missing pages with production-ready content
- Re-scan to verify all 404s have been resolved

**Quality Requirements**:
- Content must be accurate to current TFT Set 16 data
- Each page must be unique and valuable to players
- Must maintain TFT CoPilot branding and gaming aesthetic
- Must integrate seamlessly with existing site design
- Must include appropriate metadata (title, description)
- Must follow accessibility best practices

**Verification**:
- Complete site scan shows zero 404 errors
- All navigation links function correctly
- All generated pages contain real, valuable TFT content
- Content quality meets gaming community standards
- Pages are properly indexed and discoverable
- Internal linking structure is logical and complete

---

## Execution Instructions

### Order of Execution
Follow this exact order to respect dependencies:

1. **06-api-endpoints.md** (CRITICAL FIRST)
2. **04-header.md**
3. **05-footer.md** (requires API endpoints)
4. **01-hero-section.md** (requires header)
5. **07-faq-section.md**
6. **08-404-scanner-content-generator.md** (requires all previous subagents)

### Execution Method
For each subagent:
1. Read the subagent file completely
2. Execute all requirements specified in the subagent
3. Verify deliverables before moving to next subagent
4. Track progress and note any issues or decisions
5. If dependencies are not met, halt and resolve before continuing

### Quality Standards
All implementations must:
- Match the TFT gaming aesthetic (dark theme, hexagonal elements, gold/purple accents)
- Use responsive design (mobile, tablet, desktop)
- Follow accessibility best practices
- Use TypeScript and Next.js 16+ best practices
- Maintain consistent styling across all components
- Be production-ready code quality
- Target relevant TFT SEO keywords

### Design Language
- **Colors**: Dark backgrounds, gold/purple/blue accents (TFT palette)
- **Typography**: Clean, modern, gaming-appropriate fonts
- **Imagery**: Champion tiles, item icons, trait emblems from Riot data
- **Tone**: Helpful, knowledgeable, community-focused
- **Elements**: Hexagonal shapes, tier borders, rank icons

### Key Decisions to Document
1. **Data Source**: Using `riot/dragontail/15.24.1/` for Set 16 data
2. **Image Assets**: Champion tiles from `/champion/tiles/`
3. **Styling Approach**: Tailwind CSS with TFT color palette
4. **Platform Detection**: Strategy for Vercel vs AWS App Runner environment detection

## Success Criteria
The project is complete when:
- All 6 subagents have been executed successfully
- All pages are functional and routed correctly
- Header and footer appear globally
- Hero CTAs route appropriately
- FAQ displays on homepage
- All components are styled with TFT gaming aesthetic
- Site is fully responsive
- All architectural decisions documented
- Complete site scan shows zero 404 errors
- All navigation links lead to real, substantive content pages
- Site targets key TFT keywords effectively

## Progress Tracking
Use the TodoWrite tool to track progress through each subagent:
1. Create todo for each subagent
2. Mark as in_progress when starting
3. Mark as completed when verified
4. Note any blockers or issues

## Final Verification
After all subagents complete, perform end-to-end testing:
1. Navigate through all main sections
2. Verify all header navigation works
3. Confirm footer displays commit hash and deployment ID
4. Test FAQ accordion functionality
5. Verify responsive design on different screen sizes
6. Check all links and routing
7. Validate TFT gaming aesthetic throughout
8. Run complete site scan to confirm zero 404 errors
9. Verify all navigation destinations contain real TFT content
10. Review from perspective of: competitive player, casual player, content creator

## Output
Upon completion, provide:
- Summary of all implemented features
- Any architectural decisions made
- List of any known issues or future enhancements
- Confirmation that all requirements have been met
- Assessment of SEO optimization for target keywords
