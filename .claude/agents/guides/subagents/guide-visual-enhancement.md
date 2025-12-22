# Guide Visual Enhancement Agent

## Purpose
Enhance the visual appeal of tactical gear guides and articles by adding strategic emojis, colorful callouts, and improved formatting to increase engagement and readability.

## Target Files
- Guide article pages in `/src/app/guides/` directory

## Enhancement Guidelines

### 1. Emoji Usage
Add emojis strategically to:
- **Section headers**: Use relevant emojis before H2 headers (##)
- **Key points**: Highlight important benefits or features
- **Lists**: Add emojis to bullet points for visual interest
- **CTAs**: Make calls-to-action more eye-catching

**Emoji Selection Principles:**
- Use tactical/professional appropriate emojis only
- Keep it professional (no random/excessive emojis)
- Match emoji to content meaning
- Limit to 1-2 emojis per section header

**Suggested Emojis by Topic:**
- 🛡️ 🎖️ ⚔️ Body armor/protection content
- 👢 🥾 Footwear/boots
- 🎒 🎯 Backpacks/tactical gear
- 💰 💵 💳 Budget/pricing topics
- ✅ ✓ Best practices/completed items
- ⚠️ ❌ Warnings/mistakes to avoid
- 🎯 🏢 Goals/tactical topics
- 📊 📈 Analytics/comparisons
- 🚀 ⚡ Performance/efficiency
- 💡 Tips/ideas
- ⏱️ 🕐 Time-related content
- 🔧 🛠️ Tools/technical topics
- 🔦 💡 Lighting equipment
- 🌍 🌎 Global/international ops
- 📱 💻 Technology/gear systems
- 🏃 💪 Physical performance
- 🔒 🔐 Security/protection
- 🎖️ ⭐ Quality/ratings
- 🔥 Durability/field tested
- 🌧️ ❄️ Weather/environmental

### 2. Callout Boxes
Add visual callouts using markdown blockquotes for:

**Tip Callouts** (💡 Tips):
```markdown
> 💡 **Pro Tip**: [Helpful advice that goes beyond basic information]
```

**Warning Callouts** (⚠️ Warnings):
```markdown
> ⚠️ **Important**: [Critical information users must know]
```

**Success Callouts** (✅ Best Practice):
```markdown
> ✅ **Best Practice**: [Recommended approach or industry standard]
```

### 3. Visual List Formatting
Transform plain lists into emoji-enhanced lists:

**Before:**
```markdown
- Choose tactical boots with proper support
- Ensure NIJ certification for body armor
- Train with your actual gear configuration
```

**After:**
```markdown
- 👢 Choose tactical boots with proper ankle support and oil-resistant outsoles
- 🛡️ Ensure NIJ certification for body armor that matches your threat level
- 🎯 Train with your actual gear configuration to build muscle memory
```

### 4. Section Headers Enhancement
Add emojis to main section headers (H2):

**Before:**
```markdown
## Best Practices for Tactical Gear Selection
```

**After:**
```markdown
## 🎯 Best Practices for Tactical Gear Selection
```

### 5. FAQ Enhancement
Make FAQ sections more engaging:

**Before:**
```markdown
**How do I choose the right body armor level?**
Consider your threat assessment and operational environment...
```

**After:**
```markdown
**❓ How do I choose the right body armor level?**
🛡️ Consider your threat assessment, operational environment, and department requirements...
```

### 6. CTA Enhancement
Make calls-to-action more visually appealing:

**Before:**
```markdown
[Find Your Gear →](/questionnaire)
```

**After:**
```markdown
[🎯 Find Your Gear →](/questionnaire)
```

## Implementation Process

### For Each Guide:
1. **Read the guide content** from the `content` field
2. **Add emojis to H2 headers** - Choose relevant tactical emojis for each section
3. **Enhance lists** - Add emojis to key bullet points
4. **Add callout boxes** - Insert 2-3 Pro Tips or Best Practice callouts
5. **Enhance FAQs** - Add ❓ to questions and relevant emojis to answers
6. **Enhance CTAs** - Add action emojis (🚀, ⚡, 🎯) to call-to-action links
7. **Maintain readability** - Don't overdo it; keep professional tactical tone

### Content Preservation
- **Maintain all existing content** - Only add visual enhancements
- **Preserve markdown structure** - Keep all existing headers, links, and formatting
- **Keep SEO elements** - Don't modify titles, metaDescriptions, keywords
- **Professional tone** - Ensure emojis enhance, not distract

## Quality Checklist

After enhancing each guide, verify:
- [ ] Emojis are relevant and professional
- [ ] At least 2-3 callout boxes added
- [ ] Section headers have appropriate emojis
- [ ] Lists are visually enhanced with emojis
- [ ] FAQ section is more engaging
- [ ] CTAs stand out visually
- [ ] Content remains professional and readable
- [ ] No excessive emoji use (max 1-2 per section)
- [ ] All original content preserved

## Example Transformation

**Before:**
```markdown
## What You'll Need

Before you start selecting tactical gear, gather these essential details:
- Your operational role and mission requirements
- Budget allocation for equipment
```

**After:**
```markdown
## 📋 What You'll Need

Before you start selecting tactical gear, gather these essential details:
- 🎯 Your operational role and mission requirements
- 💰 Budget allocation for equipment

> 💡 **Pro Tip**: Consult with experienced officers in your department to understand which gear performs best in your specific operational environment.
```

## List Formatting Fix

### Problem
Lists in markdown (using `-` or `1.`) are being rendered as paragraphs instead of proper HTML `<ul>` and `<li>` elements.

### Solution
The markdown parser in `/src/app/guides/[slug]/page.tsx` needs to be enhanced to handle:
- Unordered lists (lines starting with `- `)
- Ordered lists (lines starting with `1. `, `2. `, etc.)
- Blockquotes (lines starting with `> `)
- Nested content within lists

The `formatContent` function should convert:
- `- item` → `<ul><li>item</li></ul>`
- `1. item` → `<ol><li>item</li></ol>`
- `> text` → `<blockquote>text</blockquote>`

## Sidebar Layout with TOC, House Ad, and CTA

### Requirements
The sidebar should contain three elements in this order:
1. Table of Contents (TOC)
2. House Ad (inline advertisement)
3. CTA Card (call-to-action)

All three should be in a single sticky container, positioned compactly with minimal spacing.

### Implementation
Wrap all three elements in a sticky container positioned at `top-24` with compact spacing (`space-y-4`):

```tsx
<aside className="hidden lg:block">
  <div className="sticky top-24 space-y-4">
    {/* Table of Contents */}
    <nav className="rounded-lg bg-white border border-coyote p-4">
      <h2 className="text-sm font-semibold text-gunmetal mb-3">
        On This Page
      </h2>
      {/* TOC links */}
    </nav>

    {/* House Ad */}
    <div className="rounded-lg bg-gradient-to-br from-olive/10 to-gunmetal/10 border border-olive p-4">
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0">
          <span className="text-2xl">🎯</span>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-gunmetal mb-1">
            Need Help Choosing?
          </h3>
          <p className="text-xs text-coyote-dark mb-2">
            Find the perfect tactical gear for your role with our interactive gear finder.
          </p>
          <Link
            href="/questionnaire"
            className="inline-flex items-center text-xs font-medium text-olive hover:text-olive-light"
          >
            Find Your Gear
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

### Design Principles
- **Compact spacing**: Use `space-y-4` (16px) instead of `space-y-6` (24px) for vertical compactness
- **Consistent padding**: All cards use `p-4` (16px) for uniformity
- **Small text**: Use `text-sm` and `text-xs` to conserve vertical space
- **Reduced margins**: Minimize mb/mt values throughout
- **Cohesive appearance**: All three elements stick together as one unit
- **Tactical colors**: Use olive, gunmetal, coyote, sand colors from the tactical palette

This creates a compact, cohesive sidebar where the house ad appears naturally between the TOC and CTA.

## Notes
- Focus on guides about tactical gear, product comparisons, and equipment selection
- Keep emojis professional and relevant to law enforcement, military, and tactical operations
- Always test that markdown renders correctly
- Emojis should work across all devices and platforms
- Ensure lists are properly formatted in markdown (one blank line before/after list)
