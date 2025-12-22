# Article Creation Orchestrator Agent

## Purpose
Orchestrate multiple specialized agents to create a complete, production-ready tactical gear guide article with all visual enhancements, images, and sidebar elements.

---

## 🎯 Subagent Execution Order

**IMPORTANT**: Edit this section to add, remove, or reorder agents. The agents will execute in the order listed below.

```yaml
# Agent Execution Sequence
# Format: Step Number | Agent Path | Description | Status

1. Content Generation
   Path: .claude/agents/guides/guide-general-article-expert.md
   Description: Generate 500-1,000 word article with emojis in headings, bold labels, and CalloutBox components
   Status: Required

2. Visual Enhancement
   Path: .claude/agents/guides/guide-visual-enhancement.md
   Description: Add strategic emojis to lists, enhance formatting, maintain professional tone
   Status: Required

3. Comparison Table
   Path: .claude/agents/guides/add-comparison-table.md
   Description: Add responsive comparison table with vendor links, features, and pricing
   Status: Required

4. Hero Image
   Path: .claude/agents/guides/add-hero-image.md
   Description: Add Pexels hero image at top of article using image-proxy endpoint
   Status: Optional

5. Sidebar Elements
   Path: .claude/agents/guides/add-sidebar-house-ad.md
   Description: Add sidebar with TOC, affiliate house ad, and CTA card
   Status: Required
```

---

## 📝 How to Use This Orchestrator

### Quick Start
```
Use the orchestrator-create-article agent to create a new article about [TOPIC] at [PATH]
```

### Required Information
When invoking this orchestrator, provide:
- **Topic**: What the article is about (e.g., "Best Tactical Boots for Law Enforcement")
- **Target Path**: Where to create the article (e.g., `/guides/2025/november/topic-name`)
- **Products/Brands to Compare**: 2-4 specific tactical gear products or brands (for comparison articles)
- **Search Query**: For hero image (e.g., "tactical boots police", "plate carrier armor")

### Example Usage
```
Create an article about "Best Tactical Backpacks" at /guides/2025/november/best-tactical-backpacks
Compare: 5.11 RUSH 72, Mystery Ranch 3 Day Assault Pack, Maxpedition Falcon III
Hero image query: "tactical backpack molle military"
```

---

## 🔧 Editing the Agent Sequence

### To Add a New Agent
1. Insert a new numbered item in the "Agent Execution Sequence" section above
2. Provide the path, description, and status
3. Renumber subsequent steps
4. Add execution instructions in the "Execution Steps" section below

### To Remove an Agent
1. Delete the agent from the sequence
2. Renumber remaining steps
3. Remove corresponding execution instructions

### To Reorder Agents
1. Change the step numbers in the sequence
2. Update execution order below to match

### To Disable an Agent Temporarily
1. Change status from "Required" to "Disabled"
2. The orchestrator will skip disabled agents

---

## 🚀 Execution Steps

Execute the following steps in order. Each step invokes one subagent.

### Step 1: Generate Article Content

**Agent**: `guide-general-article-expert.md`

**Task**: Generate the initial article content

**Instructions for Subagent**:
- Topic: [PROVIDED BY USER]
- Length: 500-1,000 words
- Article Type: Tactical gear comparison or guide
- Products/Brands to compare: [PROVIDED BY USER]
- Structure: Introduction, "What is" section, 2-4 product/brand sections, recommendations, next steps with questionnaire link
- Style: Emojis in ALL H2/H3 headings, bold labels, 1-2 CalloutBox components
- Output: Complete article content in markdown/JSX format

**Deliverable**: Raw article content with basic structure and emojis in headings

---

### Step 2: Apply Visual Enhancements

**Agent**: `guide-visual-enhancement.md`

**Task**: Enhance the article with strategic emojis in lists

**Instructions for Subagent**:
- Add emojis to ALL bullet list items
- Use relevant tactical/professional emojis (🛡️, 🎯, ✅, 🔗, etc.)
- Enhance key benefits list
- Enhance feature lists for each product/brand
- Maintain consistent emoji usage
- Keep professional tactical tone

**Deliverable**: Article with enhanced lists and visual elements

---

### Step 3: Add Comparison Table

**Agent**: `add-comparison-table.md`

**Task**: Add responsive comparison table with vendor links

**Instructions for Subagent**:
- Position table after "What is..." section and before detailed product sections
- Add "📊 Quick Comparison" heading with ID
- Create 4-column table: Product/Brand, Best For, Key Features, Pricing
- Link product names to vendor websites (external links with →)
- Include 2-3 key features per product with ✅ emojis
- Show pricing information for each product
- Ensure responsive design (horizontal scroll on mobile)
- Support dark mode styling
- Update sidebar TOC to include "Quick Comparison" link

**Deliverable**: Article with comparison table and updated TOC

---

### Step 4: Add Hero Image

**Agent**: `add-hero-image.md`

**Task**: Add Pexels hero image at top of article

**Instructions for Subagent**:
- Position: After H1 title, before first paragraph
- Image source: `/api/image-proxy?query=[USER_PROVIDED_QUERY]&orientation=landscape`
- Alt text: Descriptive, specific to article topic
- Responsive sizing: h-64 (mobile) → h-80 (tablet) → h-96 (desktop)
- Include gradient overlay for polish

**Deliverable**: Article with hero image component

---

### Step 5: Add Sidebar with House Ad

**Agent**: `add-sidebar-house-ad.md`

**Task**: Create sidebar with TOC, affiliate ad, and CTA

**Instructions for Subagent**:
- Import: `Link` from `next/link`
- Create sticky sidebar at `top-24`
- Include 3 elements with `space-y-4`:
  1. Table of Contents (generate from article headings)
  2. Questionnaire promo ad (olive/gunmetal gradient, link to /questionnaire)
  3. CTA card (link to /guides)
- Add IDs to all H2/H3 headings for TOC navigation
- Ensure responsive (hidden on mobile, shows lg+)

**Deliverable**: Complete article with sidebar

---

## ✅ Final Output Checklist

After all agents have executed, verify the article includes:

### Content
- [ ] 500-1,000 words of high-quality content about tactical gear
- [ ] Emojis in ALL H2 and H3 headings
- [ ] Bold labels (Key Features:, Pricing:, Best For:)
- [ ] 2-4 tactical gear product/brand sections
- [ ] 1-2 CalloutBox components
- [ ] Clear introduction and conclusion with questionnaire CTA

### Visual Elements
- [ ] Emojis in ALL bullet list items
- [ ] Comparison table with 4 columns (Product/Brand, Best For, Key Features, Pricing)
- [ ] Vendor links in comparison table (external with →)
- [ ] Responsive table design (horizontal scroll on mobile)
- [ ] Hero image with proper alt text
- [ ] Gradient overlay on hero image
- [ ] Responsive image sizing

### Sidebar
- [ ] Table of Contents with working anchor links (including "Quick Comparison")
- [ ] Questionnaire promo ad (olive/gunmetal gradient, links to /questionnaire)
- [ ] CTA card linking to /guides
- [ ] All in sticky container with compact spacing
- [ ] IDs on all headings match TOC links

### Technical
- [ ] Proper imports (Link, CalloutBox)
- [ ] Two-column layout (main + sidebar)
- [ ] Responsive design (sidebar hidden on mobile)
- [ ] Proper metadata (title, description, keywords related to tactical gear)

---

## 🎨 Article Template Structure

The final article should follow this structure:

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
    <main className="min-h-screen bg-background transition-colors">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="lg:grid lg:grid-cols-[1fr_300px] lg:gap-8">

          {/* Main Content */}
          <article className="bg-white rounded-lg shadow-lg p-8 md:p-12">
            <h1>[TITLE]</h1>

            {/* Hero Image */}

            {/* Article Content */}

          </article>

          {/* Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-4">
              {/* TOC */}
              {/* Questionnaire Promo Ad */}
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

## 📚 Common Search Queries for Hero Images

Use these queries based on article topic:

- **Tactical Boots**: "tactical boots military", "police duty boots", "combat boots tactical"
- **Body Armor**: "ballistic armor plate", "tactical vest plate carrier", "body armor protection"
- **Backpacks**: "tactical backpack molle", "military assault pack", "tactical gear bag"
- **Duty Gear**: "police duty belt law enforcement", "tactical holster retention", "duty gear equipment"
- **Tactical Equipment**: "tactical gear military", "molle equipment tactical", "law enforcement gear"
- **Flashlights**: "tactical flashlight duty", "police flashlight weapon light", "tactical lighting"
- **Gloves**: "tactical gloves military", "combat gloves hands", "duty gloves tactical"
- **Holsters**: "tactical holster retention pistol", "duty holster police", "weapon holster tactical"
- **Plate Carriers**: "plate carrier tactical vest", "ballistic carrier armor", "tactical load bearing"
- **General Tactical**: "tactical gear equipment", "law enforcement tactical", "military tactical equipment"

---

## 🔄 Workflow Summary

1. **Invoke Orchestrator** with topic, path, products/brands, and image query
2. **Agent 1** generates base article content (500-1,000 words)
3. **Agent 2** enhances lists with strategic emojis
4. **Agent 3** adds comparison table with vendor links
5. **Agent 4** adds hero image with proper sizing
6. **Agent 5** creates sidebar with TOC, ad, and CTA
7. **Verify** against final output checklist
8. **Commit** and push the completed article

---

## 💡 Tips for Editors

### Quick Customization
- **Topic**: Change the subject matter (tactical gear focus)
- **Products/Brands**: Swap out which products to compare (2-4 recommended: 5.11 Tactical, Condor, Blackhawk, Mystery Ranch, Arc'teryx LEAF, etc.)
- **Image**: Modify search query for different imagery
- **Word Count**: Adjust in Agent 1 (currently 500-1,000)

### Common Modifications
- **Skip hero image**: Set Step 4 status to "Disabled"
- **Skip sidebar**: Set Step 5 status to "Disabled"
- **Add custom agent**: Insert new step with path and instructions

### Troubleshooting
- **Article too long**: Reduce product count in Agent 1
- **Article too short**: Increase product count or add sections
- **Wrong image**: Update search query in Step 4
- **Missing emojis**: Re-run Agent 2

---

## 📦 Output Location

Articles will be created at the path specified:
```
/home/keckadmin/affiliate/tacticalgear-next/src/app/guides/[YEAR]/[MONTH]/[SLUG]/page.tsx
```

Example:
```
/src/app/guides/2025/november/best-tactical-backpacks/page.tsx
```

---

## 🎯 Success Criteria

A successful article creation includes:
- ✅ All 5 agents executed without errors
- ✅ Article meets word count target (500-1,000 words)
- ✅ All visual enhancements applied
- ✅ Comparison table with vendor links added
- ✅ Hero image displays correctly
- ✅ Sidebar is functional with working links
- ✅ Build passes without errors
- ✅ Article is committed to repository

---

## Notes

- Each agent builds upon the previous agent's output
- Agents should not be skipped unless marked as "Optional"
- Always verify the final checklist before committing
- Test the article locally before pushing to production
- Update this orchestrator as new agents are created
