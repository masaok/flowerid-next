# Hero Section Implementation

## Objective
Create a compelling hero section for the TFT CoPilot homepage that communicates the platform's value proposition as the ultimate Teamfight Tactics companion for comps, builds, stats, and tactics.

## Product Context

### Core Message
**TFT Comps, Stats & Build Guide**

TFT CoPilot is your Teamfight Tactics companion for TFT comps, team builds, stats, and tactics. Find the best TFT team comps and climb the ranks.

### Value Proposition
- **For Competitive Players**: Find meta comps and optimize builds to climb ranks
- **For Casual Players**: Easy-to-follow team comps and synergy guides
- **For All Players**: Up-to-date Set 16 data, champion stats, and tier lists

### Target Keywords
Incorporate these high-volume keywords naturally:
- tftcomp, tft, teamfight tactics
- tft stat, tftactic, tftbuild
- tft team, tft tactic, tftguide

## Requirements

### Site Configuration
Use the site configuration from `src/config/app.config.ts`:
- Site Name: TFT CoPilot
- Tagline: TFT Comps, Stats & Build Guide
- Description: Your Teamfight Tactics companion for TFT comps, team builds, stats, and tactics. Find the best TFT team comps and climb the ranks.

### Hero Content Structure

#### Primary Headline
- Lead with the core value proposition
- Example: "Your Ultimate TFT Companion"
- Or: "Find the Best TFT Comps & Climb"
- Or: "Teamfight Tactics Comps, Stats & Guides"

#### Sub-headline
- Explain the platform's offerings
- Example: "Browse meta team comps, analyze champion stats, and master Set 16 with data-driven builds and tier lists."

#### Key Features (3 pillars)
Display three key value propositions:

1. **Meta Comps**
   - Icon: Grid/Team formation
   - "Discover the strongest team compositions for the current meta"

2. **Champion Stats**
   - Icon: Chart/Analytics
   - "In-depth champion data, synergies, and optimal item builds"

3. **Tier Lists**
   - Icon: Trophy/Ranking
   - "Stay ahead with regularly updated tier rankings"

#### Current Set Indicator
Display prominently:
- "Set 16 Data" badge
- Patch version indicator
- "Updated for Patch 15.24" or similar

### Call-to-Action Buttons
Create multiple CTAs for key features:

#### Primary CTA (Most Prominent)
- **Text**: "Browse Comps"
- **Route**: `/comps`
- **Style**: Primary button, prominent placement
- **Purpose**: Lead users to main content

#### Secondary CTAs
1. **View Champions**
   - Text: "View Champions"
   - Route: `/champions` or `/examples/champions`
   - Style: Secondary button
   - Purpose: Champion database access

2. **Tier List**
   - Text: "Check Tier List"
   - Route: `/tier-list`
   - Style: Secondary button
   - Purpose: Meta rankings

3. **Learn More**
   - Text: "How to Use"
   - Route: `/guide` or scroll to FAQ
   - Style: Text link with arrow
   - Purpose: New player onboarding

### Visual Design

#### Aesthetic Direction
- **IS** gaming aesthetic matching TFT visual style
- **IS** dark theme with gold, purple, blue accents
- Think: Riot Games quality, esports-ready, competitive gaming
- Colors: Dark backgrounds (#0f172a, #1e293b), gold (#fbbf24), purple (#a855f7), blue (#3b82f6)
- Avoid: Generic, corporate, or overly playful aesthetics

#### Visual Elements
Consider incorporating:
- TFT hexagonal grid patterns as background
- Champion tile showcase (rotating or static)
- Subtle particle effects or ambient animations
- Tier border styling (gold, silver, bronze accents)
- Rank emblems or competitive elements
- Set 16 thematic elements

#### Layout
- Full-width hero section
- Clear visual hierarchy: Headline → Sub-headline → Features → CTAs
- Sufficient spacing for gaming dashboard feel
- Mobile-first responsive design
- Consider: Featured comp showcase, champion spotlight

### Responsive Design
- **Desktop**: Full hero with all elements visible, side-by-side layout
- **Tablet**: Stacked layout, maintain all CTAs
- **Mobile**: Stacked layout, simplified features, essential CTAs only

### Accessibility
- Proper heading hierarchy (H1 for main headline)
- Alt text for any images/icons
- Sufficient color contrast (WCAG AA minimum)
- Focus states for interactive elements
- Screen reader friendly

## Technical Implementation

### Component Structure
```typescript
// Suggested component structure
<HeroSection>
  <HeroBackground /> // Hexagonal patterns, gradients, particles
  <HeroContent>
    <SetBadge>Set 16</SetBadge>
    <HeroHeadline />
    <HeroSubheadline />
    <HeroFeatures>
      <FeatureCard icon="comps" title="Meta Comps" />
      <FeatureCard icon="stats" title="Champion Stats" />
      <FeatureCard icon="tier" title="Tier Lists" />
    </HeroFeatures>
    <HeroCTAs>
      <PrimaryButton href="/comps">Browse Comps</PrimaryButton>
      <SecondaryButton href="/champions">View Champions</SecondaryButton>
      <SecondaryButton href="/tier-list">Tier List</SecondaryButton>
    </HeroCTAs>
  </HeroContent>
  <ChampionShowcase /> // Optional: rotating champion tiles
</HeroSection>
```

### Route Configuration
Ensure the following routes are configured or stub pages created:
- `/comps` - Team composition database
- `/champions` - Champion database (can use existing `/examples/champions`)
- `/tier-list` - Tier rankings page
- `/items` - Item database
- `/traits` - Trait synergies

### Animation Considerations
- Subtle entrance animations for content
- Hover effects on buttons and cards
- Background animations should not distract from content
- Respect `prefers-reduced-motion` setting

### Performance
- Optimize any images/backgrounds
- Use Next.js Image component for champion tiles
- Consider lazy loading for below-fold elements
- Ensure fast LCP (Largest Contentful Paint)

## Content Guidelines

### Tone
- **Knowledgeable**: We understand TFT strategy
- **Helpful**: Here to help you climb
- **Community-focused**: Part of the TFT community
- **Confident**: Authoritative TFT resource
- **Accessible**: Welcoming to all skill levels

### Language
- Use TFT terminology appropriately (comps, traits, synergies, etc.)
- Keep explanations clear for newer players
- Emphasize data-driven and up-to-date information
- Include current set/patch references

### Avoid
- Overly technical jargon without explanation
- Promises of guaranteed wins or ranks
- Outdated set references
- Generic gaming platitudes

## Deliverables
- Hero section component with all content elements
- Route configuration for CTA destinations (or stub pages)
- TFT gaming aesthetic styling
- Responsive design for mobile, tablet, desktop
- Accessibility implementation
- Animation/interaction polish
- Integration with site configuration

## Verification Checklist
- [ ] Hero displays properly on homepage
- [ ] All CTA buttons route to appropriate destinations
- [ ] TFT gaming aesthetic achieved (dark theme, gold/purple accents)
- [ ] Responsive across all device sizes
- [ ] Accessibility standards met
- [ ] Performance optimized
- [ ] Content communicates TFT CoPilot value proposition
- [ ] Set 16 / current patch indicated
- [ ] Target keywords incorporated naturally
