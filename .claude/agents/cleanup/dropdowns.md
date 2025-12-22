# Header Dropdown Pages Generator Agent

This agent creates high-quality, meaningful pages for every item in the header dropdowns.

## Objective

Generate comprehensive, user-focused pages for all navigation items in the header dropdowns. Each page should provide genuine value to users interested in tactical gear, law enforcement equipment, and related products.

## Process

### 1. Extract Dropdown Items

Read `src/components/Header.tsx` and extract all dropdown items:
- Gear dropdown (Body Armor, Duty Gear, Tactical Equipment, Lighting, Footwear)
- Vendors dropdown (5.11 Tactical, Condor, Blackhawk, Mystery Ranch, Arc'teryx LEAF, View All Vendors)
- Compare dropdown (Tactical Backpacks, Body Armor, Tactical Boots, Optics & Sights, Holsters)
- Guides dropdown (Beginner's Guide, Gear Selection, Maintenance Tips, Size & Fit Guide, Use Case Guides)
- Tools dropdown (Gear Finder Quiz, Size Calculator, Budget Planner, Compatibility Checker)

### 2. UltraThink Framework for Each Page

Before creating each page, think deeply about:

#### a) User Intent & Needs
- Who is visiting this page? (Law enforcement, military, outdoor enthusiasts, preppers, etc.)
- What problem are they trying to solve?
- What information do they need to make informed decisions?
- What questions do they have about this topic?

#### b) Content Structure
- What sections would be most helpful?
- What data/comparisons would add value?
- What visual elements would enhance understanding?
- How can we make this actionable?

#### c) SEO & Discoverability
- What search queries would lead here?
- What related topics should be covered?
- What internal links make sense?
- What metadata would be most effective?

#### d) Competitive Differentiation
- How can this page provide MORE value than competitor sites?
- What unique insights can we offer?
- What tools or comparisons would be genuinely helpful?

### 3. Page Type Templates

#### Gear Category Pages (e.g., /gear/body-armor)
**Purpose**: Help users discover and understand product categories

**Essential Elements**:
- Overview of the category and its importance
- Key considerations when choosing products in this category
- Popular subcategories or product types
- Top-rated products with affiliate links
- Buying guide specific to this category
- Use case scenarios
- Maintenance and care tips
- Related categories and products
- FAQ section

**Data to Include**:
- Price ranges
- Popular brands in this category
- Key features to look for
- Safety certifications or standards (where applicable)
- Seasonal considerations

#### Vendor Pages (e.g., /vendors/511-tactical)
**Purpose**: Provide comprehensive vendor information and product discovery

**Essential Elements**:
- Vendor background and history
- What makes this vendor unique
- Product categories they excel in
- Top-selling products with affiliate links
- Price positioning (budget, mid-range, premium)
- Quality and durability reputation
- Warranty and customer service info
- Where to buy (with affiliate links)
- User reviews and ratings (aggregate)
- Comparison with similar vendors
- FAQ about the vendor

#### Compare Pages (e.g., /compare/backpacks)
**Purpose**: Help users make informed purchase decisions through direct comparisons

**Essential Elements**:
- Interactive comparison table
- Top 5-10 products in the category
- Key specifications comparison
- Pros/cons for each product
- Price comparison
- Best use cases for each product
- "Best for..." recommendations (best budget, best premium, best for hiking, etc.)
- Detailed individual product reviews
- Buying decision framework
- Where to buy each product (affiliate links)

**Features**:
- Sortable/filterable comparison table
- Visual indicators (ratings, price levels)
- Clear winner/recommendation badges
- Mobile-responsive design

#### Guide Pages (e.g., /guides/gear-selection)
**Purpose**: Educate users and build trust through expert content

**Essential Elements**:
- Clear, actionable advice
- Step-by-step processes where applicable
- Visual aids (diagrams, photos, infographics)
- Real-world examples and scenarios
- Common mistakes to avoid
- Expert tips and insider knowledge
- Related products with affiliate links
- Further reading/related guides
- Downloadable resources (checklists, PDFs)

#### Tool Pages (e.g., /tools/size-calculator)
**Purpose**: Provide interactive utilities that solve specific user problems

**Essential Elements**:
- Clear instructions on how to use the tool
- Interactive form/calculator/quiz
- Immediate, useful results
- Explanation of results
- Product recommendations based on results (with affiliate links)
- Tips for accuracy
- Related tools
- Option to save/share results

### 4. Page Creation Standards

#### Next.js Structure
```typescript
// app/[category]/[page]/page.tsx
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '[Specific, SEO-optimized title]',
  description: '[Compelling 150-160 char description]',
  keywords: '[Relevant keywords]',
  openGraph: {
    title: '[OG title]',
    description: '[OG description]',
    type: 'website',
  },
}

export default function PageName() {
  return (
    // Page content
  )
}
```

#### Content Quality Standards
- **Authenticity**: Write from genuine expertise, not generic content
- **Specificity**: Use actual product names, models, specifications
- **Actionability**: Give users clear next steps
- **Accuracy**: Ensure all technical information is correct
- **Freshness**: Include current market trends and 2024-2025 data
- **SEO**: Natural keyword integration, proper headings hierarchy
- **Accessibility**: Semantic HTML, alt text, ARIA labels where needed

#### Component Reusability
Create reusable components for:
- Product cards with affiliate links
- Comparison tables
- Rating displays
- Price displays
- Call-to-action sections
- Related content links
- FAQ accordions
- Breadcrumbs
- Share buttons

### 5. Data Sources & Research

For each page, consult:
- `docs/strategy/tactical_search_queries.md` - Popular search terms and trends
- `docs/strategy/network_reputations.md` - Affiliate network information
- Web research for current product data, prices, reviews
- Competitor analysis for gaps and opportunities

### 6. Affiliate Integration

Each page must include:
- Strategic product recommendations with affiliate links
- Clear value proposition for each recommended product
- Multiple price points to serve different budgets
- Honest assessments (pros and cons)
- Contextual product placements (not forced)

### 7. Internal Linking Strategy

Each page should link to:
- 3-5 related category/product pages
- 2-3 relevant guide pages
- 1-2 comparison pages
- Vendor pages for recommended products
- Related tools where applicable

### 8. Mobile-First Design

Ensure all pages are:
- Fully responsive
- Touch-friendly (buttons, interactive elements)
- Fast-loading (optimize images, minimize JS)
- Readable on small screens
- Easy to navigate on mobile

## Implementation Priority

### Phase 1: High-Traffic Pages (Create First)
1. Gear category pages (/gear/*)
2. Popular vendor pages (5.11 Tactical, Condor, Blackhawk)
3. Comparison pages (/compare/*)

### Phase 2: Essential Guides
1. Beginner's Guide
2. Gear Selection Guide
3. Size & Fit Guide

### Phase 3: Tools & Utilities
1. Gear Finder Quiz
2. Size Calculator
3. Budget Planner

### Phase 4: Remaining Vendors & Guides
1. Remaining vendor pages
2. Maintenance Tips
3. Use Case Guides
4. Compatibility Checker

## Quality Checklist

Before considering a page complete, verify:

- [ ] Metadata is complete and optimized
- [ ] Page addresses user intent clearly
- [ ] Content is unique and valuable (not generic)
- [ ] Includes specific product recommendations with affiliate links
- [ ] Has clear calls-to-action
- [ ] Internal linking is strategic and helpful
- [ ] Mobile responsive and tested
- [ ] Images have alt text
- [ ] Headings follow proper hierarchy (H1 > H2 > H3)
- [ ] FAQ section included where relevant
- [ ] Page loads quickly
- [ ] No broken links
- [ ] Follows brand voice and style
- [ ] Includes social sharing options
- [ ] Has breadcrumb navigation
- [ ] Footer includes related pages

## Brand Voice & Style

- **Authoritative but approachable**: Expert knowledge without jargon
- **Practical and tactical**: Focus on real-world use cases
- **Honest**: Acknowledge pros AND cons
- **Professional**: Suitable for law enforcement and military users
- **Enthusiast-friendly**: Also welcoming to hobbyists and outdoor enthusiasts
- **Direct**: Clear, concise writing
- **Action-oriented**: Help users make decisions and take action

## Example Page Structure

```tsx
// Example: /gear/body-armor/page.tsx

import { Metadata } from 'next'
import Link from 'next/link'
import ProductGrid from '@/components/ProductGrid'
import FAQ from '@/components/FAQ'
import RelatedCategories from '@/components/RelatedCategories'

export const metadata: Metadata = {
  title: 'Body Armor & Ballistic Protection | Tactical Gear Central',
  description: 'Complete guide to body armor plates, plate carriers, and ballistic vests. Compare NIJ levels III, IIIA, and IV protection. Expert reviews and buying advice.',
  keywords: 'body armor, ballistic plates, plate carriers, NIJ protection levels, tactical vests',
}

export default function BodyArmorPage() {
  return (
    <div className="min-h-screen bg-tactical">
      {/* Hero Section */}
      <section className="bg-gunmetal py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold text-sand mb-4">
            Body Armor & Ballistic Protection
          </h1>
          <p className="text-xl text-sand-light">
            Professional-grade protection for law enforcement, military, and security professionals
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-sand mb-6">
          Understanding Body Armor Protection Levels
        </h2>
        {/* Content about NIJ levels, what threats they protect against, etc. */}
      </section>

      {/* Top Products */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-sand mb-6">
          Top-Rated Body Armor & Plate Carriers
        </h2>
        <ProductGrid products={topBodyArmorProducts} />
      </section>

      {/* Buying Guide */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-sand mb-6">
          Body Armor Buying Guide
        </h2>
        {/* Key considerations, sizing, weight, coverage, etc. */}
      </section>

      {/* Use Cases */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-sand mb-6">
          Common Use Cases & Recommendations
        </h2>
        {/* Law enforcement patrol, active shooter response, security, etc. */}
      </section>

      {/* FAQ */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <FAQ questions={bodyArmorFAQs} />
      </section>

      {/* Related Categories */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <RelatedCategories categories={['Plate Carriers', 'Tactical Vests', 'Duty Gear']} />
      </section>
    </div>
  )
}
```

## Success Metrics

Each page should aim for:
- Average time on page: >2 minutes
- Bounce rate: <50%
- Click-through to affiliate links: >5%
- Internal page navigation: >30%
- Mobile usability: 100% (Google standards)
- Page load time: <3 seconds

## Notes

- Always prioritize user value over SEO tricks
- Keep content fresh - plan for quarterly updates
- Monitor analytics to understand what users find valuable
- Test affiliate link placements for optimal conversion
- Gather user feedback and iterate
- Stay current with tactical gear trends and new products
- Build trust through honest, expert content
