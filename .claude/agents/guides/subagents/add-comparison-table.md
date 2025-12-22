# Add Comparison Table Agent

## Purpose
Add a comprehensive comparison table to guide articles that compares the tactical gear products featured in the article. The table provides a quick visual reference for readers to compare features, pricing, and links to vendor websites.

---

## When to Use This Agent

Use this agent when:
- The article compares 2-4 tactical gear products or brands
- You want to provide readers with a quick comparison reference
- The article already has detailed sections for each product
- You want to enhance user experience with scannable content

---

## Table Positioning

**Preferred Location:** After the "What is..." section and before the detailed product sections.

This placement:
- Provides context before diving into details
- Gives readers a quick overview
- Allows readers to jump to specific products of interest
- Follows the information hierarchy (context → summary → details)

**Example Structure:**
```
1. Introduction
2. What is [Tactical Gear Category]?
3. 📊 Quick Comparison Table ← INSERT HERE
4. Detailed Product Section 1 (e.g., 5.11 RUSH 72)
5. Detailed Product Section 2 (e.g., Mystery Ranch 3 Day Assault Pack)
6. Detailed Product Section 3 (e.g., Maxpedition Falcon III)
7. Which Product Should You Choose?
8. Next Steps / Conclusion
```

---

## Table Structure

### Design Requirements

**Component:** Use a responsive HTML table with Tailwind CSS classes

**Columns:**
1. **Product/Brand** - Tactical gear product name (linked to official website or vendor page)
2. **Best For** - Target user or use case
3. **Key Features** - 2-3 bullet points with emojis
4. **Pricing** - Starting price or pricing range

**Styling:**
- Responsive design (scrollable on mobile)
- Dark mode support
- Alternating row colors for readability
- Bold headers
- Linked product names
- External link icons (→)

### Template

```tsx
{/* Comparison Table */}
<div className="my-8 overflow-x-auto">
  <table className="min-w-full bg-white border border-coyote rounded-lg">
    <thead className="bg-sand-light">
      <tr>
        <th className="px-6 py-3 text-left text-xs font-bold text-gunmetal uppercase tracking-wider">
          Product
        </th>
        <th className="px-6 py-3 text-left text-xs font-bold text-gunmetal uppercase tracking-wider">
          Best For
        </th>
        <th className="px-6 py-3 text-left text-xs font-bold text-gunmetal uppercase tracking-wider">
          Key Features
        </th>
        <th className="px-6 py-3 text-left text-xs font-bold text-gunmetal uppercase tracking-wider">
          Pricing
        </th>
      </tr>
    </thead>
    <tbody className="divide-y divide-coyote">
      <tr className="hover:bg-sand-light/40">
        <td className="px-6 py-4 whitespace-nowrap">
          <a
            href="https://vendor-url.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-olive font-semibold hover:underline"
          >
            Product Name →
          </a>
        </td>
        <td className="px-6 py-4 text-sm text-gunmetal">
          Target audience description
        </td>
        <td className="px-6 py-4 text-sm text-gunmetal">
          <ul className="list-none space-y-1">
            <li>✅ Feature 1</li>
            <li>✅ Feature 2</li>
            <li>✅ Feature 3</li>
          </ul>
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-gunmetal">
          $X.XX
        </td>
      </tr>
      {/* Additional rows for other products */}
    </tbody>
  </table>
</div>
```

---

## Content Guidelines

### Product Column
- Link to official vendor website or product page
- Use noopener noreferrer for security
- Add arrow (→) to indicate external link
- Make text olive and bold
- Include hover underline effect

### Best For Column
- Keep it concise (5-10 words)
- Focus on target user or use case
- Examples:
  - "Patrol officers & daily duty"
  - "Tactical teams & operations"
  - "Security professionals"
  - "Law enforcement & military"

### Key Features Column
- List 2-3 most important features
- Use checkmark emoji (✅) for consistency
- Keep each feature brief (3-5 words)
- Focus on differentiating capabilities
- Use list formatting for readability

### Pricing Column
- Show starting price if available
- Use "$XXX.XX" format
- If range: "$XXX - $XXX"
- If custom pricing: "Custom pricing"
- Include key pricing unit when relevant

---

## Example Comparison Table

Here's an example for tactical backpacks:

```tsx
{/* Comparison Table */}
<div className="my-8 overflow-x-auto">
  <table className="min-w-full bg-white border border-coyote rounded-lg">
    <thead className="bg-sand-light">
      <tr>
        <th className="px-6 py-3 text-left text-xs font-bold text-gunmetal uppercase tracking-wider">
          Product
        </th>
        <th className="px-6 py-3 text-left text-xs font-bold text-gunmetal uppercase tracking-wider">
          Best For
        </th>
        <th className="px-6 py-3 text-left text-xs font-bold text-gunmetal uppercase tracking-wider">
          Key Features
        </th>
        <th className="px-6 py-3 text-left text-xs font-bold text-gunmetal uppercase tracking-wider">
          Pricing
        </th>
      </tr>
    </thead>
    <tbody className="divide-y divide-coyote">
      <tr className="hover:bg-sand-light/40">
        <td className="px-6 py-4 whitespace-nowrap">
          <a
            href="https://www.511tactical.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-olive font-semibold hover:underline"
          >
            5.11 RUSH 72 →
          </a>
        </td>
        <td className="px-6 py-4 text-sm text-gunmetal">
          72-hour operations & patrol
        </td>
        <td className="px-6 py-4 text-sm text-gunmetal">
          <ul className="list-none space-y-1">
            <li>✅ 55L capacity</li>
            <li>✅ MOLLE webbing</li>
            <li>✅ Hydration compatible</li>
          </ul>
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-gunmetal">
          $169.99
        </td>
      </tr>
      <tr className="hover:bg-sand-light/40">
        <td className="px-6 py-4 whitespace-nowrap">
          <a
            href="https://www.mysteryranch.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-olive font-semibold hover:underline"
          >
            Mystery Ranch 3DAP →
          </a>
        </td>
        <td className="px-6 py-4 text-sm text-gunmetal">
          Military & special operations
        </td>
        <td className="px-6 py-4 text-sm text-gunmetal">
          <ul className="list-none space-y-1">
            <li>✅ 3,000 cu in capacity</li>
            <li>✅ Tri-zip design</li>
            <li>✅ MOLLE webbing</li>
          </ul>
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-gunmetal">
          $325.00
        </td>
      </tr>
      <tr className="hover:bg-sand-light/40">
        <td className="px-6 py-4 whitespace-nowrap">
          <a
            href="https://www.maxpedition.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-olive font-semibold hover:underline"
          >
            Maxpedition Falcon III →
          </a>
        </td>
        <td className="px-6 py-4 text-sm text-gunmetal">
          Extended operations & deployment
        </td>
        <td className="px-6 py-4 text-sm text-gunmetal">
          <ul className="list-none space-y-1">
            <li>✅ 35L capacity</li>
            <li>✅ 1050D ballistic nylon</li>
            <li>✅ Lifetime warranty</li>
          </ul>
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-gunmetal">
          $219.99
        </td>
      </tr>
    </tbody>
  </table>
</div>
```

---

## Implementation Steps

1. **Identify the products** mentioned in the article by reading through the content
2. **Extract key information** for each product:
   - Official website URL or vendor page
   - Target user/audience ("Best For")
   - 2-3 key differentiating features
   - Pricing information
3. **Position the table** after the "What is..." section and before detailed product sections
4. **Add section heading** (e.g., "📊 Quick Comparison")
5. **Create the table** using the template above
6. **Verify responsive design** works on mobile (table should scroll horizontally if needed)
7. **Test styling** with tactical color scheme

---

## Section Heading

Add a new H2 heading before the table:

```tsx
<h2 id="quick-comparison" className="text-3xl font-bold text-gunmetal mt-12 mb-6">
  📊 Quick Comparison
</h2>
```

This creates a scannable anchor link and follows the article's emoji heading pattern.

---

## Vendor URL Guidelines

### Finding Official URLs
- Use the brand's official homepage or product page
- Prefer HTTPS URLs
- Use clean URLs (no tracking parameters)
- If affiliate links exist, use those instead
- Examples:
  - `https://www.511tactical.com`
  - `https://www.condoroutdoor.com`
  - `https://www.blackhawk.com`
  - `https://www.mysteryranch.com`
  - `https://leaf.arcteryx.com`

### Link Attributes
Always include:
- `target="_blank"` - Opens in new tab
- `rel="noopener noreferrer"` - Security best practice
- `className="text-olive font-semibold hover:underline"`

---

## Mobile Responsiveness

The table must be responsive on mobile devices:

```tsx
<div className="my-8 overflow-x-auto">
  {/* Table content */}
</div>
```

The `overflow-x-auto` class allows horizontal scrolling on small screens where the table is too wide.

**Alternative for very narrow screens:** Consider stacking table data vertically using CSS grid on mobile, but horizontal scroll is generally acceptable for comparison tables.

---

## Tactical Color Scheme Support

Ensure all table elements use the tactical color palette:
- Background: `bg-white`
- Borders: `border-coyote`
- Headers: `bg-sand-light`
- Text: `text-gunmetal`
- Hover: `hover:bg-sand-light/40`
- Links: `text-olive`
- Dividers: `divide-coyote`

---

## Common Tactical Gear Brand URLs

Here are common tactical gear brand URLs for reference:

**Major Tactical Brands:**
- 5.11 Tactical: `https://www.511tactical.com`
- Condor: `https://www.condoroutdoor.com`
- Blackhawk: `https://www.blackhawk.com`
- Mystery Ranch: `https://www.mysteryranch.com`
- Arc'teryx LEAF: `https://leaf.arcteryx.com`

**Footwear Brands:**
- Danner: `https://www.danner.com`
- Bates: `https://www.batesfootwear.com`
- Salomon: `https://www.salomon.com`
- Rocky: `https://www.rockyboots.com`
- Under Armour: `https://www.underarmour.com`

**Body Armor & Protection:**
- Safariland: `https://www.safariland.com`
- Point Blank: `https://www.pointblankenterprises.com`
- AR500 Armor: `https://www.ar500armor.com`
- Spartan Armor: `https://www.spartanarmorsystems.com`

**Lighting:**
- Streamlight: `https://www.streamlight.com`
- SureFire: `https://www.surefire.com`
- Olight: `https://www.olightstore.com`
- Petzl: `https://www.petzl.com`

**Load Bearing Equipment:**
- High Speed Gear: `https://www.highspeedgear.com`
- Maxpedition: `https://www.maxpedition.com`
- Tactical Tailor: `https://www.tacticaltailor.com`
- Blue Force Gear: `https://www.blueforcegear.com`

---

## Testing Checklist

After adding the comparison table, verify:

- [ ] Table appears after "What is..." section
- [ ] All vendor links open in new tabs
- [ ] Links have proper security attributes (noopener noreferrer)
- [ ] Table is horizontally scrollable on mobile
- [ ] Tactical color scheme is applied correctly
- [ ] All features use checkmark emojis
- [ ] Pricing information is accurate
- [ ] Column headers are bold and uppercase
- [ ] Hover effects work on rows
- [ ] Text is readable with tactical colors

---

## Notes

- Keep the table concise - don't duplicate all information from detailed sections
- Focus on scannable, high-level comparison data
- Use consistent emoji (✅) for all features
- Maintain logical ordering of products (by price, popularity, or category)
- Update the Table of Contents in sidebar to include "Quick Comparison" link
- The table enhances, not replaces, the detailed product sections below it
