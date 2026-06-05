from PIL import Image

# Open the logo image
img = Image.open('src/assets/oasis logo.png')

# Get image dimensions
width, height = img.size

# Crop to get more of the logo (increase from 40% to 50%)
crop_width = int(width * 0.5)

# Crop the image to get only the logo
logo_only = img.crop((0, 0, crop_width, height))

# Create a square image for favicon
square_size = max(crop_width, height)
square_img = Image.new('RGBA', (square_size, square_size), (255, 255, 255, 0))

# Calculate position to center the logo
x_offset = (square_size - crop_width) // 2
y_offset = (square_size - height) // 2

# Paste the logo in the center
square_img.paste(logo_only, (x_offset, y_offset), logo_only if logo_only.mode == 'RGBA' else None)

# Add padding to make logo larger in the final favicon
# Reduce the square size by removing padding
padding = int(square_size * 0.1)  # 10% padding
logo_with_padding = square_img.crop((padding, padding, square_size - padding, square_size - padding))

# Save as favicon in multiple sizes
# 64x64 for high-res favicon
favicon_64 = logo_with_padding.resize((64, 64), Image.Resampling.LANCZOS)
favicon_64.save('src/assets/favicon-64.png', 'PNG')

# 48x48 for larger favicon
favicon_48 = logo_with_padding.resize((48, 48), Image.Resampling.LANCZOS)
favicon_48.save('src/assets/favicon-48.png', 'PNG')

# 32x32 for standard favicon
favicon_32 = logo_with_padding.resize((32, 32), Image.Resampling.LANCZOS)
favicon_32.save('src/assets/favicon-32.png', 'PNG')

# 16x16 for browser tab
favicon_16 = logo_with_padding.resize((16, 16), Image.Resampling.LANCZOS)
favicon_16.save('src/assets/favicon-16.png', 'PNG')

# 180x180 for Apple touch icon
favicon_180 = logo_with_padding.resize((180, 180), Image.Resampling.LANCZOS)
favicon_180.save('src/assets/favicon-180.png', 'PNG')

print("Favicon images created successfully!")
print("- favicon-16.png (16x16)")
print("- favicon-32.png (32x32)")
print("- favicon-48.png (48x48)")
print("- favicon-64.png (64x64)")
print("- favicon-180.png (180x180)")
