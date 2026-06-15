import re

# Define hero images for each quote category (unique Unsplash images)
hero_images = {
    "long-distance-love-quotes": "https://images.unsplash.com/photo-1463100099107-aa0980c362e6?w=1200&h=500&fit=crop",
    "love-proposal-quotes": "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=1200&h=500&fit=crop",
    "marriage-quotes": "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1200&h=500&fit=crop",
    "sad-love-quotes": "https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?w=1200&h=500&fit=crop",
    "friendship-love-quotes": "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=1200&h=500&fit=crop",
    "quotes-for-husband": "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=1200&h=500&fit=crop",
    "quotes-for-wife": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=1200&h=500&fit=crop",
    "funny-anniversary-quotes": "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=1200&h=500&fit=crop",
    "short-anniversary-captions": "https://images.unsplash.com/photo-1478128459585-af2ff1cd8b3c?w=1200&h=500&fit=crop",
    "instagram-anniversary-captions": "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1200&h=500&fit=crop",
    "instagram-captions": "https://images.unsplash.com/photo-1494774157365-9e04c6720e47?w=1200&h=500&fit=crop",
}

base_dir = "src/app/quotes"

for category, hero_url in hero_images.items():
    filepath = f"{base_dir}/{category}/[page]/page.tsx"
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # Find QuoteCollectionPage and add heroImage if not present
        if "heroImage" not in content:
            # Replace isFirstPage={currentPage === 1} with isFirstPage={currentPage === 1} heroImage="..."
            new_content = content.replace(
                'isFirstPage={currentPage === 1}',
                f'isFirstPage={{currentPage === 1}} heroImage="{hero_url}"'
            )
            if new_content != content:
                with open(filepath, 'w', encoding='utf-8') as f:
                    f.write(new_content)
                print(f"✓ Updated {category}")
            else:
                print(f"✗ Could not update {category} - pattern not found")
        else:
            print(f"- Skipped {category} - already has heroImage")
    except FileNotFoundError:
        print(f"! File not found: {filepath}")
    except Exception as e:
        print(f"! Error processing {category}: {e}")

print("\nDone!")