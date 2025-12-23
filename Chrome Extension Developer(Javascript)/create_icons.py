#!/usr/bin/env python3
"""
Create placeholder PNG icons for the Chrome extension
"""

from PIL import Image, ImageDraw, ImageFont
import os

def create_icon(size, filename):
    """Create a simple icon with AF text on green background"""
    # Create a new image with green background
    img = Image.new('RGBA', (size, size), (76, 175, 80, 255))  # #4CAF50 green
    draw = ImageDraw.Draw(img)
    
    # Try to use a default font, fallback to default if not available
    try:
        # Calculate font size based on icon size
        font_size = max(size // 4, 8)
        font = ImageFont.truetype("arial.ttf", font_size)
    except:
        try:
            font_size = max(size // 4, 8)
            font = ImageFont.load_default()
        except:
            font = None
    
    # Add "AF" text in white
    if font:
        # Get text bounding box for centering
        bbox = draw.textbbox((0, 0), "AF", font=font)
        text_width = bbox[2] - bbox[0]
        text_height = bbox[3] - bbox[1]
        
        # Center the text
        x = (size - text_width) // 2
        y = (size - text_height) // 2
        
        draw.text((x, y), "AF", fill=(255, 255, 255, 255), font=font)
    else:
        # Fallback: simple text without custom font
        draw.text((size//3, size//3), "AF", fill=(255, 255, 255, 255))
    
    # Add a white border
    border_width = max(size // 16, 1)
    draw.rectangle([0, 0, size-1, size-1], outline=(255, 255, 255, 255), width=border_width)
    
    # Save the image
    img.save(filename, 'PNG')
    print(f"Created {filename} ({size}x{size})")

def main():
    """Create all required icon sizes"""
    icons_dir = 'icons'
    
    # Ensure icons directory exists
    if not os.path.exists(icons_dir):
        os.makedirs(icons_dir)
    
    # Create icons in required sizes
    sizes = [16, 48, 128]
    for size in sizes:
        filename = f"{icons_dir}/icon{size}.png"
        create_icon(size, filename)
    
    print("All icons created successfully!")

if __name__ == "__main__":
    main()