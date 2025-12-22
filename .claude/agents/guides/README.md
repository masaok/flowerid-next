# Tactical Gear Guide Agent System

This directory contains the orchestrator and subagents for creating high-quality tactical gear guide articles.

---

## Quick Start Examples

### Example 1: Create a Tactical Boots Comparison Article

```
Use @.claude/agents/guides/orchestrator-create-article.md to create a new article at /guides/2025/november/best-tactical-boots-law-enforcement

Compare: 5.11 A.T.A.C. 2.0, Danner Tachyon, Bates GX-8
Hero image query: "tactical boots military police"
```

### Example 2: Create a Tactical Backpack Guide

```
Use @.claude/agents/guides/orchestrator-create-article.md to create a new article at /guides/2025/november/best-tactical-backpacks-patrol

Compare: 5.11 RUSH 72, Mystery Ranch 3 Day Assault Pack, Maxpedition Falcon III
Hero image query: "tactical backpack molle military"
```

### Example 3: Create a Body Armor Guide

```
Use @.claude/agents/guides/orchestrator-create-article.md to create a new article at /guides/2025/november/body-armor-buying-guide

Topic: NIJ ratings, plate carriers, fit and sizing
Compare: AR500 Level III+, Spartan Armor Level IV, RMA Defense Level IV
Hero image query: "ballistic armor plate carrier tactical"
```

---

## Agent System Overview

### Orchestrator Agent
**File**: `orchestrator-create-article.md`

**Purpose**: Coordinates all subagents to create a complete, production-ready tactical gear article

**What It Does**:
1. Generates base article content (500-1,000 words)
2. Enhances lists with tactical emojis
3. Adds comparison table
4. Adds hero image from Pexels
5. Creates sidebar with TOC, gear finder ad, and CTA

### Subagents

#### 1. Content Generation (`guide-general-article-expert.md`)
- Writes 500-1,000 word tactical gear articles
- Expert in tactical gear, law enforcement equipment, military gear
- Includes emojis in headings, bold labels, CalloutBox components
- Covers brands: 5.11 Tactical, Condor, Blackhawk, Mystery Ranch, Arc'teryx LEAF

#### 2. Visual Enhancement (`guide-visual-enhancement.md`)
- Adds tactical emojis to lists (🛡️, 👢, 🎒, 🔦, etc.)
- Creates callout boxes for tips and best practices
- Enhances professional tactical tone

#### 3. Comparison Table (`add-comparison-table.md`)
- Creates responsive product comparison tables
- Links to vendor websites
- Shows pricing, features, best-for descriptions
- Uses tactical color scheme (olive, gunmetal, sand)

#### 4. Hero Image (`add-hero-image.md`)
- Adds Pexels images via `/api/image-proxy`
- Tactical-focused image queries
- Responsive sizing with gradient overlay

#### 5. Sidebar Elements (`add-sidebar-house-ad.md`)
- Table of Contents with anchor links
- Gear Finder Quiz promotion (olive/gunmetal gradient)
- CTA card linking to /guides

---

## Article Structure

Every article follows this structure:

```tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import CalloutBox from '@/components/CalloutBox';

export const metadata: Metadata = {
  title: '[ARTICLE TITLE] - Tactical Gear Center',
  description: '[DESCRIPTION]',
  keywords: '[KEYWORDS]',
};

export default function ArticlePage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="lg:grid lg:grid-cols-[1fr_300px] lg:gap-8">

          {/* Main Content */}
          <article className="bg-white rounded-lg shadow-lg p-8 md:p-12">
            <h1>Article Title</h1>
            {/* Hero Image */}
            {/* Content with emojis, tables, callouts */}
          </article>

          {/* Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-4">
              {/* TOC */}
              {/* Gear Finder Ad */}
              {/* CTA */}
            </div>
          </aside>

        </div>
      </div>
    </main>
  );
}
```

---

## Common Tactical Gear Topics

### Equipment Categories
- **Body Armor**: NIJ ratings, plate carriers, soft armor, ballistic plates
- **Tactical Boots**: Duty boots, side-zip boots, waterproof boots, combat boots
- **Backpacks**: Assault packs, 3-day packs, MOLLE backpacks, patrol bags
- **Duty Gear**: Holsters, duty belts, magazine pouches, restraints
- **Tactical Equipment**: MOLLE pouches, chest rigs, tactical gloves, gear accessories
- **Lighting**: Tactical flashlights, weapon lights, headlamps, duty lights

### Comparison Topics
- "Best [Product] for [Role]" (e.g., "Best Tactical Boots for Law Enforcement")
- "[Product A] vs [Product B]" (e.g., "5.11 RUSH 72 vs Mystery Ranch 3DAP")
- "Top [Category] in 2025" (e.g., "Top Plate Carriers for Tactical Operations in 2025")

### Educational Topics
- "Complete Guide to [Topic]" (e.g., "Complete Guide to NIJ Body Armor Ratings")
- "How to Choose [Product]" (e.g., "How to Choose the Right Tactical Boots")
- "Understanding [Feature]" (e.g., "Understanding MOLLE System Compatibility")

---

## Tactical Brands & Vendors

### Major Tactical Brands
- **5.11 Tactical**: Apparel, backpacks, boots, duty gear
- **Condor**: Affordable tactical gear, MOLLE pouches, vests
- **Blackhawk**: Holsters, tactical gear, hydration systems
- **Mystery Ranch**: Premium backpacks, military packs
- **Arc'teryx LEAF**: High-end tactical apparel, premium gear

### Footwear Brands
- **Danner**: Premium tactical boots, military boots
- **Bates**: Law enforcement boots, duty footwear
- **Salomon**: Tactical shoes, lightweight boots
- **Rocky**: Military boots, duty footwear
- **Under Armour**: Tactical boots, performance footwear

### Body Armor & Protection
- **Safariland**: Holsters, body armor, duty gear
- **AR500 Armor**: Ballistic plates, plate carriers
- **Spartan Armor**: Body armor, ballistic protection
- **RMA Defense**: NIJ-certified armor plates

### Load Bearing & Equipment
- **High Speed Gear**: MOLLE pouches, magazine pouches
- **Maxpedition**: Tactical backpacks, gear bags
- **Blue Force Gear**: Belts, pouches, MOLLE gear
- **Tactical Tailor**: Custom tactical gear, pouches

### Lighting
- **Streamlight**: Tactical flashlights, weapon lights
- **SureFire**: Premium tactical lights, weapon lights
- **Olight**: Tactical flashlights, duty lights
- **Petzl**: Headlamps, tactical lighting

---

## Keyword Research Examples

### Long-Tail Keywords for Tactical Gear

**General Tactical Gear**
- best tactical gear for law enforcement 2025
- affordable tactical gear for patrol officers
- military grade tactical equipment for security
- lightweight tactical gear for hot weather
- waterproof tactical gear for outdoor operations

**Tactical Backpacks**
- molle compatible tactical backpack 40l
- best tactical backpack for 72 hour operations
- tactical assault pack with hydration bladder
- patrol backpack for law enforcement
- military assault pack with frame

**Tactical Boots**
- side zip tactical boots for patrol officers
- waterproof tactical boots goretex military
- tactical boots for wide feet comfortable
- duty boots for law enforcement 8 inch
- lightweight tactical boots for hot weather

**Body Armor**
- NIJ level 3a body armor for patrol
- plate carrier setup for beginners tactical
- lightweight plate carrier for security
- ballistic plates level 4 for law enforcement
- body armor sizing guide for officers

**Duty Gear**
- retention holster level 2 for duty belt
- tactical duty belt setup guide
- magazine pouches for patrol officers
- duty gear for new law enforcement officers
- patrol gear essentials for police

**Tactical Equipment**
- molle pouches kit organization system
- tactical gloves touchscreen compatible kevlar
- tactical flashlight rechargeable 1000 lumens
- chest rig setup for tactical operations
- tactical gear for security professionals

**Role-Specific**
- tactical gear for patrol officers daily duty
- best tactical equipment for security guards
- tactical gear for swat team operations
- law enforcement tactical equipment essentials
- military tactical gear for deployment

**Brand & Quality Focused**
- made in usa tactical gear brands
- budget tactical gear that actually works
- tactical gear reviews and comparisons 2025
- premium tactical gear worth investment
- law enforcement approved tactical equipment

---

## SEO Best Practices

### Keyword Integration
- Use primary keyword in first paragraph
- Include 3-5 secondary keywords naturally
- Add LSI (semantic) keywords throughout
- Keep keyword density at 1-2% (natural)

### Article Optimization
- Write compelling meta titles (55-60 chars)
- Create descriptive meta descriptions (150-160 chars)
- Use emojis in ALL H2 and H3 headings
- Include specific pricing for all products
- Add comparison tables for scanability

### Internal Linking
- Link to related category pages (/gear/body-armor, /gear/footwear)
- Link to vendor pages (/vendors/511-tactical)
- Link to comparison tools (/compare/backpacks)
- Link to questionnaire (/questionnaire)

---

## Content Quality Checklist

Before publishing, ensure:

- [ ] 500-1,000 words of focused content
- [ ] Emojis in every H2 and H3 heading
- [ ] Bold labels (Key Features:, Pricing:, Best For:)
- [ ] 2-4 product comparisons with full details
- [ ] Comparison table with vendor links
- [ ] Hero image with tactical context
- [ ] Sidebar with TOC, gear finder ad, CTA
- [ ] Specific pricing for all products
- [ ] NIJ ratings or specifications where relevant
- [ ] Professional, authoritative tone
- [ ] Clear recommendations and next steps
- [ ] Link to /questionnaire for gear finder

---

## Example Prompts

### Create Tactical Boots Article
```
Use the orchestrator agent to create an article about tactical boots for law enforcement.
Path: /guides/2025/november/best-tactical-boots-patrol-officers
Products: 5.11 A.T.A.C. 2.0 8", Danner Tachyon 8", Bates GX-8 GORE-TEX
Hero image: "tactical boots military police duty"
Focus: Comfort, durability, side-zip convenience, waterproofing
```

### Create Body Armor Guide
```
Use the orchestrator agent to create a body armor buying guide.
Path: /guides/2025/november/body-armor-buying-guide-law-enforcement
Products: AR500 Level III+, Spartan Level IV, RMA Defense 1155
Hero image: "ballistic plate carrier tactical vest"
Focus: NIJ ratings, threat levels, fit and sizing, carrier options
```

### Create Backpack Comparison
```
Use the orchestrator agent to create a tactical backpack comparison.
Path: /guides/2025/november/tactical-backpacks-72-hour-operations
Products: 5.11 RUSH 72, Mystery Ranch 3DAP, Maxpedition Falcon III
Hero image: "tactical backpack molle assault pack"
Focus: Capacity, durability, MOLLE compatibility, hydration systems
```

---

## File Organization

```
.claude/agents/guides/
├── README.md (this file)
├── orchestrator-create-article.md (main orchestrator)
├── guide-general-article-expert.md (content generation)
├── guide-visual-enhancement.md (emoji enhancement)
├── add-comparison-table.md (product tables)
├── add-hero-image.md (Pexels images)
└── add-sidebar-house-ad.md (sidebar components)
```

---

## Support & Updates

- For questions about the agent system, consult this README
- To modify agent behavior, edit the specific subagent file
- To change the workflow, update orchestrator-create-article.md
- Test agents on development articles before production use

---

## Notes

- All agents use tactical color scheme (olive, gunmetal, coyote, sand)
- Focus on law enforcement, military, and security professional audience
- Emphasize NIJ ratings, specifications, and professional standards
- Include specific pricing and vendor links for all products
- Maintain professional, authoritative tone throughout
- Link to /questionnaire for personalized gear recommendations
