# Header Implementation

## Objective
Create a professional, global header component for TFT CoPilot with logo, navigation, and dropdown menus tailored to TFT players seeking comps, stats, and game data.

## Product Context

### Brand Positioning
- **TFT companion app** — not generic gaming site
- Data-driven resource for competitive and casual players
- Community-focused gaming aesthetic
- SEO-optimized for TFT keywords

### Navigation Strategy
Structure navigation to serve player needs:
- **Quick access**: Comps, Champions, Items, Traits
- **Meta insights**: Tier List, Stats
- **Resources**: Guides, About

## Requirements

### Layout
- **Top Left**: Site logo and name
  - Logo should link to homepage
  - Name: "TFT CoPilot"
  - Use site branding from `src/config/app.config.ts`

- **Top Right**: Navigation links and dropdowns
  - "Comps" link
  - "Champions" dropdown
  - "Items" dropdown
  - "Traits" link
  - "Tier List" link
  - "Stats" dropdown

### Navigation Structure

#### Comps (Direct Link)
- **Route**: `/comps`
- Primary content destination
- Links to team composition database

#### Champions Dropdown
Links related to champion data:
- **All Champions** → `/champions` - Full champion database
- **By Tier** → `/champions/tier` - Champions grouped by cost tier
- **By Trait** → `/champions/traits` - Champions grouped by origin/class
- **Set 16 New** → `/champions/set-16` - New champions in Set 16
- **Stats & Builds** → `/champions/builds` - Optimal item builds per champion

#### Items Dropdown
Links related to item data:
- **All Items** → `/items` - Complete item database
- **Craftable Items** → `/items/craftable` - Combined items
- **Components** → `/items/components` - Base components
- **Radiant Items** → `/items/radiant` - Radiant variants
- **Item Builder** → `/items/builder` - Interactive item combination tool
- **Best in Slot** → `/items/bis` - Best items per champion

#### Traits (Direct Link)
- **Route**: `/traits`
- Links to trait synergy database

#### Tier List (Direct Link)
- **Route**: `/tier-list`
- Links to meta tier rankings

#### Stats Dropdown
Links related to game statistics:
- **Meta Stats** → `/stats` - Current meta analysis
- **Comp Win Rates** → `/stats/comps` - Team comp performance
- **Champion Performance** → `/stats/champions` - Champion win rates
- **Trait Analysis** → `/stats/traits` - Trait effectiveness
- **Patch History** → `/stats/patches` - Historical patch data

### Additional Navigation Elements

#### Search (Optional but Recommended)
- Quick search for champions, items, traits
- Keyboard shortcut (Cmd/Ctrl + K)
- Search modal or inline search

#### Set Indicator
- Display current set badge: "Set 16"
- Small, subtle placement near logo or in header

### Design Requirements
- TFT gaming aesthetic (dark theme, gold/purple accents)
- Clean, modern navigation
- Color scheme: Dark backgrounds, gold (#fbbf24), purple (#a855f7) accents
- Typography: Gaming-appropriate, readable fonts
- Should be sticky/fixed to top of page
- Responsive design for mobile devices (hamburger menu)
- Appropriate hover effects and transitions
- Dropdown menus are accessible and keyboard-navigable

### Dropdown Behavior (IMPORTANT)
- **Stay Open on Hover/Click**: Dropdowns must remain open while user is interacting
- **Allow Item Selection**: User can move cursor through menu without closure
- **Close on Click Away**: Dropdown closes when clicking outside
- **Close on Item Click**: Dropdown closes after selecting menu item
- **One Dropdown at a Time**: Opening new dropdown closes any open one
- **Keyboard Navigation**: Support Arrow keys, Enter, Escape to close
- **Mobile Behavior**: Touch-friendly on mobile devices

### Global Implementation
- Header should be global to the entire site
- Implement as a layout component
- Ensure it works across all pages
- Maintain consistent appearance across all routes

## Technical Implementation

### Component Structure
```typescript
// Suggested structure
<Header>
  <HeaderContainer>
    <Logo href="/">
      <LogoImage />
      <SiteName>TFT CoPilot</SiteName>
      <SetBadge>Set 16</SetBadge>
    </Logo>

    <DesktopNav>
      <NavLink href="/comps">Comps</NavLink>
      <NavDropdown label="Champions" items={championItems} />
      <NavDropdown label="Items" items={itemItems} />
      <NavLink href="/traits">Traits</NavLink>
      <NavLink href="/tier-list">Tier List</NavLink>
      <NavDropdown label="Stats" items={statsItems} />
    </DesktopNav>

    <HeaderActions>
      <SearchButton />
    </HeaderActions>

    <MobileMenuButton />
  </HeaderContainer>

  <MobileNav>
    {/* Mobile menu content */}
  </MobileNav>
</Header>
```

### State Management
- Use React state for dropdown open/close
- Implement click-away detection (useEffect with document listener)
- Handle only-one-open logic
- Manage mobile menu open state

### Dropdown Component
```typescript
interface NavDropdownProps {
  label: string;
  items: {
    label: string;
    href: string;
    description?: string;
    icon?: React.ReactNode;
    badge?: string; // e.g., "New", "Updated"
  }[];
}
```

### Route Configuration
Ensure routes are configured for all navigation destinations:

**Main Routes:**
- `/comps`
- `/champions`
- `/items`
- `/traits`
- `/tier-list`
- `/stats`

**Champion Routes:**
- `/champions`
- `/champions/tier`
- `/champions/traits`
- `/champions/set-16`
- `/champions/builds`

**Item Routes:**
- `/items`
- `/items/craftable`
- `/items/components`
- `/items/radiant`
- `/items/builder`
- `/items/bis`

**Stats Routes:**
- `/stats`
- `/stats/comps`
- `/stats/champions`
- `/stats/traits`
- `/stats/patches`

### Mobile Navigation
- Hamburger menu icon for mobile
- Full-screen or slide-out mobile menu
- Collapsible sections for each dropdown category
- Touch-friendly target sizes
- Close button clearly visible
- Smooth animations

### Accessibility
- ARIA labels for navigation elements
- `role="menu"` and `role="menuitem"` for dropdowns
- `aria-expanded` for dropdown state
- Keyboard navigation (Tab, Arrow keys, Enter, Escape)
- Focus management
- Screen reader friendly
- Sufficient color contrast

### Animation & Transitions
- Smooth dropdown open/close animations
- Subtle hover effects on links
- Mobile menu slide animation
- Respect `prefers-reduced-motion`

## Visual Design Details

### Logo
- Create or use TFT CoPilot logo
- Scalable SVG preferred
- Works on dark background
- Clear at small sizes (mobile)
- Consider hexagonal or TFT-themed element

### Typography
- Navigation items: Medium weight, readable
- Dropdown items: Regular weight
- Site name: Bold/Semi-bold
- Consistent sizing across breakpoints

### Colors
- Background: Dark (#0f172a or #1e293b)
- Text: Light (#f8fafc or #e2e8f0)
- Hover: Gold (#fbbf24) or purple (#a855f7) accent
- Active link indicator: Gold underline or background
- Dropdown background: Slightly lighter dark

### Spacing
- Adequate padding for touch targets (44px minimum)
- Clear separation between nav sections
- Dropdown items easily scannable
- Consistent spacing system

## Deliverables
- Global header component
- Dropdown menu components with proper behavior
- Navigation routing configuration
- Mobile-responsive navigation (hamburger menu)
- Search button/modal (optional)
- TFT gaming aesthetic styling
- Accessibility implementation
- Click-away detection implementation
- Add to root layout for global presence

## Verification Checklist
- [ ] Header appears on all pages
- [ ] All dropdown menus open/close correctly
- [ ] Click-away closes open dropdowns
- [ ] Only one dropdown open at a time
- [ ] All navigation links route correctly
- [ ] Mobile menu functions properly
- [ ] Keyboard navigation works
- [ ] Accessibility attributes present
- [ ] TFT gaming aesthetic achieved
- [ ] Set 16 indicator visible
- [ ] Responsive design works across all breakpoints
- [ ] Animation is smooth and appropriate
