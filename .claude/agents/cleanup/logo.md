# Logo to Favicon Conversion Agent

This agent converts an SVG logo file to various favicon formats for web applications.

## Process

1. **Create or update the logo SVG** (`public/logo.svg`)
   - Ensure the SVG is square (512x512 recommended)
   - Use appropriate colors from the site theme
   - Include border and text elements as needed

2. **Convert SVG to PNG formats using librsvg2**
   ```bash
   cd public
   rsvg-convert -w 32 -h 32 logo.svg -o favicon-32x32.png
   rsvg-convert -w 16 -h 16 logo.svg -o favicon-16x16.png
   rsvg-convert -w 180 -h 180 logo.svg -o apple-touch-icon.png
   rsvg-convert -w 192 -h 192 logo.svg -o android-chrome-192x192.png
   rsvg-convert -w 512 -h 512 logo.svg -o android-chrome-512x512.png
   ```

3. **Create favicon.ico** (multi-resolution ICO file)
   ```bash
   convert favicon-32x32.png favicon-16x16.png favicon.ico
   ```
   Note: Requires ImageMagick. If not available, use an alternative tool or online converter.

4. **Verify files created**
   - favicon.ico
   - favicon-16x16.png
   - favicon-32x32.png
   - apple-touch-icon.png
   - android-chrome-192x192.png
   - android-chrome-512x512.png

## Tools Required

- **librsvg2-bin**: Provides `rsvg-convert` for SVG to PNG conversion
  ```bash
  sudo apt-get install librsvg2-bin
  ```

- **ImageMagick**: Provides `convert` for creating ICO files
  ```bash
  sudo apt-get install imagemagick
  ```

## Current Logo Specs

- Background: Olive (#6B7E3F)
- Border: Olive Dark (#4A5A2A), 12px width
- Text: "TGC", Tactical color (#1A1F16)
- Font: Arial, bold, 200px
- Shape: Square with no border radius
