# Extension Icons

This Chrome extension requires PNG icon files in three sizes:
- 16x16 pixels (icon16.png)
- 48x48 pixels (icon48.png) 
- 128x128 pixels (icon128.png)

## Creating Icons

You can create these icons using any image editing software. Here's what you need to know:

1. **Design**: Create a simple, clean icon representing form filling/automation
2. **Colors**: Use green (#4CAF50) as the primary color to match the extension theme
3. **Format**: Save as PNG files
4. **Location**: Place all three files in the `icons/` directory

## Quick Icon Creation Options:

### Option 1: Online Tools
- Use online PNG generators like Canva, GIMP online, or similar tools
- Search for "form fill icon" or "document check icon"

### Option 2: Simple Design
- Create a simple document icon with a checkmark
- Green background (#4CAF50) with white document/checkmark
- Ensure it's readable at 16x16 pixels

### Option 3: Using the SVG
The `icons/icon.svg` file contains a vector design that can be converted to PNG using:
- Online SVG to PNG converters
- Vector graphics software
- Chrome browser (open SVG and take screenshot, then resize)

## Temporary Solution
For immediate testing, you can use any existing PNG file and rename it to the required sizes. The extension will work, but the icons may not be visually appealing.

## Important Notes
- Chrome extensions require actual PNG files, not SVG
- Each size serves a different purpose (toolbar, extensions page, Chrome Web Store)
- Icons should be clear and recognizable at small sizes