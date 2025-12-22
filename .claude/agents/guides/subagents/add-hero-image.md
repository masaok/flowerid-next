# Add Hero Image Agent

## Purpose
Add a visually compelling hero image to the top of tactical gear guide articles using the Pexels API via the `/api/image-proxy` endpoint.

## Image Placement
The hero image should appear:
- **After** the H1 title
- **Before** the introductory paragraphs
- **Full-width** within the article container

## Implementation

### 1. Hero Image Component Structure

```tsx
{/* Hero Image */}
<div className="relative w-full h-64 md:h-80 lg:h-96 rounded-lg overflow-hidden mb-8">
  <img
    src="/api/image-proxy?query=SEARCH_QUERY&orientation=landscape"
    alt="DESCRIPTIVE_ALT_TEXT"
    className="w-full h-full object-cover"
  />
  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
</div>
```

### 2. Image Proxy Endpoint

**Endpoint**: `/api/image-proxy`

**Query Parameters**:
- `query` (required): Search term for Pexels (e.g., "tactical boots military", "plate carrier armor", "tactical backpack molle")
- `orientation`: Image orientation - `landscape` (recommended), `portrait`, or `square`

**Example Usage**:
```tsx
src="/api/image-proxy?query=tactical%20boots%20military&orientation=landscape"
```

### 3. Complete Implementation Example

```tsx
export default function ArticlePage() {
  return (
    <main className="min-h-screen bg-background transition-colors">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="lg:grid lg:grid-cols-[1fr_300px] lg:gap-8">
          {/* Main Content */}
          <article className="bg-white rounded-lg shadow-lg p-8 md:p-12">
            <h1 className="text-4xl font-bold text-gunmetal mb-6">
              Article Title
            </h1>

            {/* Hero Image */}
            <div className="relative w-full h-64 md:h-80 lg:h-96 rounded-lg overflow-hidden mb-8">
              <img
                src="/api/image-proxy?query=tactical%20boots%20military&orientation=landscape"
                alt="Professional tactical boots for law enforcement and military use"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>

            {/* Article Content */}
            <p className="text-lg text-coyote-dark mb-4">
              Introduction paragraph...
            </p>
            {/* Rest of content */}
          </article>

          {/* Sidebar */}
          <aside className="hidden lg:block">
            {/* Sidebar content */}
          </aside>
        </div>
      </div>
    </main>
  );
}
```

## Search Query Guidelines

Choose relevant search queries based on article topic:

### Tactical Boots & Footwear
- "tactical boots military"
- "police duty boots"
- "combat boots tactical"
- "law enforcement footwear"
- "military boots side zip"

### Body Armor & Protection
- "ballistic armor plate"
- "tactical vest plate carrier"
- "body armor protection"
- "police body armor"
- "ballistic vest tactical"

### Tactical Backpacks
- "tactical backpack molle"
- "military assault pack"
- "tactical gear bag"
- "combat backpack military"
- "law enforcement backpack"

### Duty Gear
- "police duty belt law enforcement"
- "tactical holster retention"
- "duty gear equipment"
- "law enforcement duty gear"
- "tactical duty equipment"

### Tactical Equipment
- "tactical gear military"
- "molle equipment tactical"
- "law enforcement gear"
- "military tactical equipment"
- "tactical operations gear"

### Flashlights & Lighting
- "tactical flashlight duty"
- "police flashlight weapon light"
- "tactical lighting equipment"
- "duty flashlight law enforcement"
- "tactical headlamp military"

### Gloves & Accessories
- "tactical gloves military"
- "combat gloves hands"
- "duty gloves tactical"
- "military tactical gloves"
- "law enforcement gloves"

### Holsters
- "tactical holster retention pistol"
- "duty holster police"
- "weapon holster tactical"
- "law enforcement holster"
- "retention holster duty"

### Plate Carriers & Load Bearing
- "plate carrier tactical vest"
- "ballistic carrier armor"
- "tactical load bearing"
- "molle vest tactical"
- "tactical chest rig"

### General Tactical
- "tactical gear equipment"
- "law enforcement tactical"
- "military tactical equipment"
- "tactical operations"
- "professional tactical gear"

### General Best Practices
- Use 2-4 word queries for best results
- Prefer law enforcement/military/tactical contexts
- Include "tactical", "military", "police", or "law enforcement" for relevant imagery
- Test query in browser first: `/api/image-proxy?query=YOUR_QUERY`

## Design Specifications

### Responsive Heights
- Mobile: `h-64` (256px)
- Tablet: `md:h-80` (320px)
- Desktop: `lg:h-96` (384px)

### Styling Details
- Border radius: `rounded-lg` (8px)
- Margin bottom: `mb-8` (32px spacing from content)
- Object fit: `object-cover` (fills container, maintains aspect ratio)
- Overlay: Optional gradient `bg-gradient-to-t from-black/20` for text readability

### Accessibility
- **Always include descriptive alt text**
- Alt text should describe the image content
- Be specific: "Professional tactical boots for law enforcement patrol duty" not "boots image"

## Image Caching

The `/api/image-proxy` endpoint handles:
- Fetching from Pexels API
- Image optimization
- Caching for performance
- Error handling (returns placeholder if Pexels fails)

## Example Alt Text Templates

**Tactical Boots Articles**:
- "Professional tactical boots for law enforcement patrol duty"
- "Military combat boots with side zipper on duty officer"
- "Waterproof tactical boots for all-terrain law enforcement operations"

**Body Armor Articles**:
- "NIJ-certified ballistic plate carrier for tactical operations"
- "Law enforcement officer wearing body armor vest"
- "Tactical plate carrier with MOLLE webbing system"

**Backpack Articles**:
- "Tactical backpack with MOLLE system for military operations"
- "Law enforcement officer with assault pack on patrol"
- "Military-grade tactical backpack for 72-hour missions"

**Duty Gear Articles**:
- "Law enforcement duty belt with retention holster"
- "Police officer wearing complete duty gear setup"
- "Tactical duty equipment for patrol officers"

**Tactical Equipment Articles**:
- "Professional tactical gear for law enforcement operations"
- "Military tactical equipment layout on field table"
- "MOLLE-compatible tactical gear and accessories"

**Flashlight Articles**:
- "High-lumen tactical flashlight for law enforcement duty"
- "Police officer using tactical flashlight on night patrol"
- "Weapon-mounted tactical light for law enforcement"

**Holster Articles**:
- "Retention holster on law enforcement duty belt"
- "Tactical holster with level 2 retention system"
- "Police officer drawing from duty holster"

## Error Handling

The image-proxy endpoint includes fallback behavior:
- Returns a placeholder image if Pexels API fails
- Handles network errors gracefully
- No need for additional error handling in component

## Performance Considerations

- Images are lazy-loaded by default in modern browsers
- Pexels provides optimized images
- Use `orientation=landscape` for consistent aspect ratios
- Consider using `loading="lazy"` attribute for below-fold images

## Notes
- Images refresh when page rebuilds (gets new image from Pexels)
- For consistent images, consider saving specific Pexels URLs
- Test different queries to find best visual match
- Avoid overly generic queries like "gear" or "equipment"
- Focus on tactical/professional context for best imagery
