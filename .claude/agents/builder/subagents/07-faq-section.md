# FAQ Section Implementation

## Objective
Create a professional FAQ (Frequently Asked Questions) section to be displayed at the bottom of the homepage, addressing common questions about TFT CoPilot, team comps, tier lists, and Teamfight Tactics gameplay.

## Product Context

### Audience Considerations
The FAQ must address questions from different TFT player types:
- **Competitive Players**: Meta, tier lists, optimization questions
- **Casual Players**: How to use the site, basics, getting started
- **New Players**: TFT fundamentals, learning resources
- **Returning Players**: Set changes, what's new

### FAQ Goals
- Help players find information quickly
- Improve SEO with keyword-rich content
- Reduce confusion about how to use the site
- Establish TFT CoPilot as a knowledgeable resource
- Address common TFT gameplay questions

### Target Keywords
Incorporate naturally:
- tft comps, tft team, tft build
- teamfight tactics, tft guide
- tft tier list, tft meta
- tft stat, tft tactic

## Requirements

### Placement
- Display at the bottom of the homepage (above the footer)
- Part of the homepage layout
- Clearly separated from other homepage content sections
- Consider also making accessible from a dedicated `/faq` page

### FAQ Content Structure

Organize FAQs by topic area:

#### Section 1: About TFT CoPilot

1. **What is TFT CoPilot?**
   - Explain the platform's purpose
   - Companion site for Teamfight Tactics
   - Provides comps, stats, builds, and tier lists
   - Helps players improve and climb ranks

2. **Is TFT CoPilot free to use?**
   - Yes, all features are free
   - No account required to browse
   - Community-focused resource

3. **How often is the data updated?**
   - Updated for each patch
   - Set 16 data currently
   - Stats refresh regularly
   - Mention patch version

4. **Where does your data come from?**
   - Riot Games Data Dragon
   - Community contributions
   - Match data analysis
   - Official Riot API

#### Section 2: Team Comps & Builds

5. **How do I find the best TFT comps?**
   - Navigate to Comps page
   - Filter by traits, difficulty, or tier
   - Each comp shows champions, items, positioning
   - Meta comps updated regularly

6. **What does S-tier, A-tier, etc. mean?**
   - Tier list ranking explanation
   - S = strongest in current meta
   - A = very strong, consistent
   - B = viable, situational
   - C = weaker, niche use

7. **How do I build a team comp?**
   - Start with a core trait or carry
   - Add synergy champions
   - Optimize items for carry
   - Check positioning guides

8. **What are the best items for each champion?**
   - Check champion page for BiS (best in slot)
   - Item builder tool available
   - Varies by comp and meta

#### Section 3: TFT Gameplay Basics

9. **What is TFT (Teamfight Tactics)?**
   - Auto-battler game by Riot Games
   - 8 players compete
   - Build team from shared champion pool
   - Last player standing wins

10. **What are traits in TFT?**
    - Champion synergies (Origins and Classes)
    - Activate by having multiple champions with same trait
    - Higher tiers = stronger bonuses
    - Foundation of team building

11. **How do items work in TFT?**
    - Combine components for full items
    - Each champion can hold 3 items
    - Item combinations are permanent
    - Some items are carry-specific

12. **What is economy in TFT?**
    - Gold management strategy
    - Interest thresholds (10, 20, 30, 40, 50 gold)
    - Win/loss streaks give bonus gold
    - Balance leveling vs rolling

#### Section 4: Set 16 Specific

13. **What's new in Set 16?**
    - New champions and traits
    - Set mechanic overview
    - Major meta changes
    - Link to Set 16 page

14. **Which champions are strongest in Set 16?**
    - Link to tier list
    - Top carries currently
    - Changes each patch

15. **What are the best comps in Set 16?**
    - Link to meta comps
    - Varies by patch
    - Multiple viable strategies

#### Section 5: Using the Site

16. **How do I search for a champion?**
    - Use search bar
    - Navigate to Champions page
    - Filter by trait, cost, or name

17. **How do I use the Item Builder?**
    - Select components to see combinations
    - View all recipes
    - Check champion recommendations

18. **Can I save my favorite comps?**
    - Bookmark feature (if available)
    - Or use browser bookmarks
    - Future feature if not available

#### Section 6: Community & Support

19. **How can I suggest a feature or report a bug?**
    - Feedback page link
    - Discord community
    - Contact form

20. **Is TFT CoPilot affiliated with Riot Games?**
    - Not officially affiliated
    - Community-created resource
    - Uses official Riot data with permission
    - Riot Games disclaimer

### Design Requirements
- Accordion or collapsible design for questions/answers
- Clean, scannable, gaming aesthetic
- TFT color scheme (dark theme, gold/purple accents)
- Section headings for topic organization
- Mobile responsive
- Accessible keyboard navigation
- Smooth expand/collapse animations

### User Experience
- Allow multiple questions open simultaneously
- Clear visual indication of open/closed state
- Smooth transitions/animations
- Search/filter function (optional but valuable)
- "Still have questions? Contact us" at the bottom
- Link to full FAQ page if more questions exist

## Technical Implementation

### Component Structure
```typescript
<FAQSection>
  <SectionTitle>Frequently Asked Questions</SectionTitle>
  <FAQIntro>
    Get answers about TFT CoPilot and Teamfight Tactics
  </FAQIntro>

  <FAQCategoryTabs>
    <Tab>All</Tab>
    <Tab>About</Tab>
    <Tab>Comps</Tab>
    <Tab>Gameplay</Tab>
    <Tab>Set 16</Tab>
  </FAQCategoryTabs>

  <FAQAccordion>
    <FAQItem question="..." answer="..." category="..." />
    ...
  </FAQAccordion>

  <FAQFooter>
    <ContactCTA>Still have questions? Join our Discord</ContactCTA>
  </FAQFooter>
</FAQSection>
```

### FAQ Data Structure
```typescript
interface FAQItem {
  id: string;
  question: string;
  answer: string | React.ReactNode; // Allow rich content with links
  category: 'about' | 'comps' | 'gameplay' | 'set16' | 'site' | 'community';
  keywords?: string[]; // For SEO and filtering
  order: number;
}

const faqData: FAQItem[] = [
  {
    id: 'what-is-tft-copilot',
    question: 'What is TFT CoPilot?',
    answer: 'TFT CoPilot is your companion for Teamfight Tactics...',
    category: 'about',
    keywords: ['tft', 'teamfight tactics', 'companion'],
    order: 1,
  },
  // ...
];
```

### Accordion Implementation
- Use Radix UI, Headless UI, or custom implementation
- Support keyboard navigation (Enter, Space to toggle)
- ARIA attributes for accessibility
- Smooth height transitions
- Icon rotation on open/close (chevron or plus/minus)

### Filtering/Tabs
- Optional category filter tabs
- Show all by default
- Smooth filter transitions
- URL state sync (optional)

### Accessibility
- `role="region"` for FAQ section
- `aria-expanded` on toggle buttons
- Proper heading hierarchy
- Keyboard navigation support
- Focus management
- Screen reader announcements

## Content Guidelines

### Tone
- **Helpful**: Genuinely useful answers
- **Knowledgeable**: TFT expertise shows
- **Friendly**: Community-focused vibe
- **Concise**: Get to the point
- **Accurate**: Correct information

### Writing Style
- Keep answers concise but complete
- Use bullet points for clarity where appropriate
- Link to deeper resources (comps page, tier list, etc.)
- Include current set/patch references where relevant
- Use TFT terminology correctly

### SEO Considerations
- Include target keywords naturally in questions and answers
- Use proper heading structure
- Ensure content is indexable
- Rich answers that provide value

## Deliverables
- FAQ component with accordion functionality
- FAQ content (questions and answers)
- Category filtering (optional but recommended)
- Integration into homepage
- TFT gaming aesthetic styling
- Responsive design
- Accessibility implementation
- Maintainable content structure
- Internal links to relevant pages

## Verification Checklist
- [ ] FAQ displays at bottom of homepage (above footer)
- [ ] Accordion expand/collapse works correctly
- [ ] All questions have substantive answers
- [ ] Content addresses different player types
- [ ] TFT gaming aesthetic achieved
- [ ] Mobile responsive design works
- [ ] Keyboard navigation functions
- [ ] Accessibility attributes present
- [ ] Category filtering works (if implemented)
- [ ] Links to other pages work correctly
- [ ] Target keywords incorporated naturally
- [ ] Set 16 / current patch mentioned
