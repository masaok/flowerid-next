# Add Sidebar House Ad Agent

## Purpose
Add a promotional house ad to guide article sidebars promoting the main questionnaire tool for tactical gear matching.

## Requirements
- Link to `/questionnaire` for the main gear finder tool
- Add house ad directly below the Table of Contents
- Keep all sidebar elements in the same sticky container
- Use compact spacing for vertical efficiency
- Use tactical color scheme (olive/gunmetal)

## Implementation

### 1. Import Link Component
```tsx
import Link from 'next/link';
```

### 2. Sidebar Structure
The sidebar should contain these elements in order:
1. Table of Contents
2. **House Ad (Gear Finder Quiz)**
3. CTA Card

All wrapped in a single sticky container:
```tsx
<aside className="hidden lg:block">
  <div className="sticky top-24 space-y-4">
    {/* TOC */}
    {/* House Ad */}
    {/* CTA */}
  </div>
</aside>
```

### 3. House Ad Component
Promote the questionnaire matching tool with tactical styling:

```tsx
{/* House Ad - Find Your Gear */}
<div className="rounded-lg bg-gradient-to-br from-olive/10 to-gunmetal/10 border border-olive p-4">
  <div className="flex items-start space-x-3">
    <div className="flex-shrink-0">
      <span className="text-2xl">🎯</span>
    </div>
    <div>
      <h3 className="text-sm font-semibold text-gunmetal mb-1">
        Find Your Perfect Gear
      </h3>
      <p className="text-xs text-coyote-dark mb-2">
        Answer quick questions to get personalized tactical gear recommendations for your role.
      </p>
      <Link
        href="/questionnaire"
        className="inline-flex items-center text-xs font-medium text-olive hover:text-olive-light"
      >
        Take the Quiz
        <svg className="w-3 h-3 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </Link>
    </div>
  </div>
</div>
```

### 4. Complete Sidebar Example

```tsx
import Link from 'next/link';

<aside className="hidden lg:block">
  <div className="sticky top-24 space-y-4">
    {/* Table of Contents */}
    <nav className="rounded-lg bg-white border border-coyote p-4">
      <h2 className="text-sm font-semibold text-gunmetal mb-3">
        On This Page
      </h2>
      <ul className="space-y-2">
        <li>
          <a href="#introduction" className="text-xs text-coyote-dark hover:text-olive">
            Introduction
          </a>
        </li>
        <li>
          <a href="#quick-comparison" className="text-xs text-coyote-dark hover:text-olive">
            📊 Quick Comparison
          </a>
        </li>
        {/* More TOC links */}
      </ul>
    </nav>

    {/* House Ad - Find Your Gear */}
    <div className="rounded-lg bg-gradient-to-br from-olive/10 to-gunmetal/10 border border-olive p-4">
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0">
          <span className="text-2xl">🎯</span>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-gunmetal mb-1">
            Find Your Perfect Gear
          </h3>
          <p className="text-xs text-coyote-dark mb-2">
            Answer quick questions to get personalized tactical gear recommendations for your role.
          </p>
          <Link
            href="/questionnaire"
            className="inline-flex items-center text-xs font-medium text-olive hover:text-olive-light"
          >
            Take the Quiz
            <svg className="w-3 h-3 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </div>

    {/* CTA Card */}
    <div className="rounded-lg bg-white border border-coyote p-4">
      <h3 className="text-sm font-semibold text-gunmetal mb-2">
        Browse More Guides
      </h3>
      <p className="text-xs text-coyote-dark mb-3">
        Explore comprehensive guides on tactical gear selection and equipment reviews.
      </p>
      <Link
        href="/guides"
        className="block w-full text-center px-3 py-2 bg-olive text-tactical text-xs font-medium hover:bg-olive-light transition-colors uppercase tracking-wider"
      >
        View All Guides
      </Link>
    </div>
  </div>
</aside>
```

## Design Specifications

### Tactical Color Scheme
- **Background**: Olive-to-gunmetal gradient (`from-olive/10 to-gunmetal/10`)
- **Border**: Olive (`border-olive`)
- **Text**: Gunmetal for headings (`text-gunmetal`)
- **Links**: Olive accent for links (`text-olive`)
- **Description**: Coyote-dark for body text (`text-coyote-dark`)

### Spacing
- Padding: `p-4` (16px) to match other sidebar cards
- Gap between icon and content: `space-x-3` (12px)
- Vertical spacing in container: `space-y-4` (16px)

### Typography
- Heading: `text-sm font-semibold text-gunmetal`
- Description: `text-xs text-coyote-dark`
- Link: `text-xs font-medium text-olive hover:text-olive-light`

### Features
- Internal link to questionnaire tool
- Hover states on link
- Responsive (hidden on mobile, shows on lg+)
- Icon: 🎯 target emoji (represents tactical precision/gear selection)

## Table of Contents Implementation

The TOC should be generated from all H2 and H3 headings in the article:

```tsx
{/* Table of Contents */}
<nav className="rounded-lg bg-white border border-coyote p-4">
  <h2 className="text-sm font-semibold text-gunmetal mb-3">
    On This Page
  </h2>
  <ul className="space-y-2">
    <li>
      <a href="#what-is" className="text-xs text-coyote-dark hover:text-olive">
        🛡️ What is Body Armor?
      </a>
    </li>
    <li>
      <a href="#quick-comparison" className="text-xs text-coyote-dark hover:text-olive">
        📊 Quick Comparison
      </a>
    </li>
    <li>
      <a href="#top-products" className="text-xs text-coyote-dark hover:text-olive">
        🎯 Top Products
      </a>
    </li>
    <li>
      <a href="#which-to-choose" className="text-xs text-coyote-dark hover:text-olive">
        💡 Which Should You Choose?
      </a>
    </li>
    <li>
      <a href="#next-steps" className="text-xs text-coyote-dark hover:text-olive">
        🚀 Next Steps
      </a>
    </li>
  </ul>
</nav>
```

## CTA Card Implementation

The CTA card promotes browsing more guides:

```tsx
{/* CTA Card */}
<div className="rounded-lg bg-white border border-coyote p-4">
  <h3 className="text-sm font-semibold text-gunmetal mb-2">
    Browse More Guides
  </h3>
  <p className="text-xs text-coyote-dark mb-3">
    Explore comprehensive guides on tactical gear selection and equipment reviews.
  </p>
  <Link
    href="/guides"
    className="block w-full text-center px-3 py-2 bg-olive text-tactical text-xs font-medium hover:bg-olive-light transition-colors uppercase tracking-wider"
  >
    View All Guides
  </Link>
</div>
```

## Adding IDs to Headings

Ensure all H2 and H3 headings have `id` attributes for TOC navigation:

```tsx
<h2 id="what-is" className="text-3xl font-bold text-gunmetal mt-12 mb-6">
  🛡️ What is Body Armor and Why Do You Need It?
</h2>

<h2 id="quick-comparison" className="text-3xl font-bold text-gunmetal mt-12 mb-6">
  📊 Quick Comparison
</h2>

<h2 id="top-products" className="text-3xl font-bold text-gunmetal mt-12 mb-6">
  🎯 Top Body Armor Products
</h2>

<h3 id="product-1" className="text-2xl font-bold text-gunmetal mt-8 mb-4">
  🛡️ AR500 Level III+ Plates - The Budget Choice
</h3>
```

## Notes
- Links to `/questionnaire` for personalized gear matching
- Olive/gunmetal gradient matches tactical site branding
- Maintains consistent spacing with other sidebar elements
- Promotes the main value proposition of the site
- Icon (🎯) represents tactical precision and targeted gear selection
- All elements use tactical color palette for brand consistency
