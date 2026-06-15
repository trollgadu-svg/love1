from pathlib import Path

updates = {
    'beach-sunset-proposal': {
        'content': 'A beach sunset proposal blends golden light, soft sand and the sound of waves into a memory you will carry forever.',
        'story': 'Walking hand in hand along the shoreline while candles flicker in the sand creates an intimate, cinematic moment. You feel the warmth of the evening and the sincerity of each whispered word, making the proposal feel gentle, alive and unmistakably real.'
    },
    'rooftop-candlelight-proposal': {
        'content': 'A rooftop candlelight proposal turns a city evening into a private world of glow, glass and heartfelt romance.',
        'story': 'Above the city lights, every flicker of candlelight feels personal and electric. The view is breathtaking, but the best part is the quiet pulse between two people as they stand together against the skyline and choose to say yes.'
    },
    'home-decoration-proposal': {
        'content': 'Decorating your home for a proposal makes the moment feel lovingly handcrafted, safe and deeply personal.',
        'story': 'Transforming familiar rooms with flowers, soft lights and memories makes the surprise effortless and emotional. The comfort of home brings out the truest reactions and lets the proposal feel like a shared story that started long before the ring appeared.'
    },
    'candlelight-dinner-proposal': {
        'content': 'A candlelight dinner proposal creates a classic romantic setting full of soft shadows, warm conversation and meaningful intention.',
        'story': 'The glow of candles on the table sets the stage, but the real magic is the way your words land in the quiet between courses. It becomes more than a dinner—it becomes a memory where every detail feels chosen for them.'
    },
    'garden-proposal-setup': {
        'content': 'A garden proposal brings nature into the moment, with blooming flowers, sunlight and fresh air creating a gentle romantic backdrop.',
        'story': 'Walking toward a floral arch among soft greenery feels like stepping into a secret place built only for the two of you. Each fragrant blossom and warm breeze helps the moment feel tender, hopeful and beautifully alive.'
    },
    'fairy-light-balcony-proposal': {
        'content': 'A balcony lit with fairy lights gives a proposal a cozy, sparkling charm that feels intimate and dreamlike at once.',
        'story': 'The tiny lights glow softly around you, making the balcony feel like a world suspended in twilight. It is a simple setting made unforgettable by the emotion in your voice and the way the night seems to hold its breath for you both.'
    },
    'luxury-hotel-room-proposal': {
        'content': 'A luxury hotel room proposal is polished, elegant and filled with pampering details that turn the moment into a memorable escape.',
        'story': 'The moment you step into a suite decorated with roses and candlelight, the everyday world falls away. It is a lavish surprise that feels personal, warm and full of the kind of unforgettable romance you dream about.'
    },
    'rain-proposal-idea': {
        'content': 'A rain proposal uses weather to create dramatic romance, making every drop feel like part of your story.',
        'story': 'Standing together in soft rain with city lights reflecting on wet pavement makes the moment cinematic and deeply emotional. You feel vulnerability and joy in equal measure, and the shared laughter under the umbrella becomes part of the memory.'
    },
    'airport-surprise-proposal': {
        'content': 'An airport proposal turns a reunion into a beautiful surprise full of emotion, relief and the excitement of being together again.',
        'story': 'After separation and travel, seeing their face light up when the ring appears is instantly unforgettable. The busy terminal fades away as the two of you share a quiet, heartfelt moment in the middle of life returning to normal.'
    },
    'photo-gallery-proposal': {
        'content': 'A photo gallery proposal celebrates your shared history by surrounding the moment with the images that define your love.',
        'story': 'Walking through meaningful pictures together helps the proposal feel like the next chapter of a story you have already been writing. Each frame brings back a memory, making the “yes” feel rich with the time you have already spent together.'
    },
    'memory-lane-proposal': {
        'content': 'A memory lane proposal is a thoughtful walk through your relationship, with every step remembering why you chose each other.',
        'story': 'As they read notes and relive moments along the path, the final surprise feels perfectly earned. It is emotional, nostalgic and full of intimacy, like the two of you are reliving the best parts of your life together before the moment changes everything.'
    },
    'surprise-ring-box-proposal': {
        'content': 'A surprise ring box proposal creates a beautifully quiet reveal when the ring appears exactly when they least expect it.',
        'story': 'The gentle click of a ring box opening over a soft setting makes the whole scene feel intimate and timeless. It feels less like a performance and more like a simple, honest gesture that captures the heart of your relationship.'
    },
    'car-boot-proposal': {
        'content': 'A car boot proposal turns a familiar place into a magical surprise filled with lights, flowers and personality.',
        'story': 'Opening the trunk to discover a glowing romantic scene feels playful and deeply personal. It is a creative surprise that combines everyday life with the kind of excitement and tenderness that makes a proposal unforgettable.'
    },
    'cinema-hall-proposal': {
        'content': 'A cinema hall proposal is dramatic and emotional, especially when your story is revealed on the big screen.',
        'story': 'The room goes quiet as the film shifts from a normal movie to your memories and message. The shared tears, applause and the cinematic reveal all add a sense of wonder that lasts long after the credits roll.'
    },
    'drone-proposal-idea': {
        'content': 'A drone proposal adds modern spectacle, surprise and aerial movement to a heartfelt romantic moment.',
        'story': 'When the drone comes into view carrying a message, the scene feels both surprising and magical. It is the kind of proposal that blends technology with emotion to make the moment feel like a story from a movie.'
    },
    'proposal-during-vacation': {
        'content': 'A vacation proposal makes travel memories even more meaningful by choosing the perfect destination moment to say yes.',
        'story': 'Whether on a beach, city street or mountain overlook, the surprise becomes part of a larger adventure. It feels fresh, exciting and deeply connected to the joy of discovering new places together.'
    },
    'proposal-during-concert': {
        'content': 'A concert proposal uses the energy of live music to make the moment feel public, emotional and unforgettable.',
        'story': 'The lights shift, the crowd cheers and suddenly the moment belongs to the two of you. It is an exhilarating way to propose that combines the thrill of music with the warmth of a shared surprise.'
    },
    'flash-mob-proposal': {
        'content': 'A flash mob proposal is playful, high-energy and designed to leave a lasting impression on everyone present.',
        'story': 'When dancers appear and the music starts, the surprise is impossible to forget. It turns a simple moment into a lively celebration of love, making the proposal feel grand and joyful at the same time.'
    },
    'cafe-surprise-proposal': {
        'content': 'A cafe proposal is intimate and charming, with the aroma of coffee adding warmth to a heartfelt moment.',
        'story': 'A quiet table in a cozy cafe becomes the perfect backdrop when the ring arrives unexpectedly. It feels sweet, sincere and beautifully relaxed—just like the seasons of your relationship.'
    },
    'beach-picnic-proposal': {
        'content': 'A beach picnic proposal blends relaxed seaside vibes with thoughtful details and gentle romance.',
        'story': 'Sharing a picnic blanket with the ocean nearby creates an easy, natural moment for the proposal. It is a simple scene made special by how comfortable and connected you both feel together.'
    },
    'yacht-proposal': {
        'content': 'A yacht proposal feels lavish and intimate, with the open water adding the perfect sense of freedom and luxury.',
        'story': 'Cruising across calm waves while the sun sets makes the proposal feel cinematic and serene. It is a luxurious way to show that you want to build a future filled with beautiful, unforgettable experiences.'
    },
    'road-trip-proposal': {
        'content': 'A road trip proposal turns adventure into romance, with the journey itself becoming part of the story.',
        'story': 'Stopping at a scenic overlook or hidden spot makes the surprise feel spontaneous and deeply memorable. It is a proposal wrapped in adventure, joy and the kind of connection only time on the road can create.'
    },
    'proposal-under-fireworks': {
        'content': 'A fireworks proposal is bold, dramatic and full of color, making the moment feel truly unforgettable.',
        'story': 'The sky bursts to life above you just as you ask the question, and the world seems to sparkle in agreement. The bright display makes the emotion feel larger than life and the memory impossible to forget.'
    },
    'helicopter-proposal': {
        'content': 'A helicopter proposal adds adrenaline and luxury, turning your romantic moment into an elevated adventure.',
        'story': 'Floating above the world together gives the question a breathless, cinematic quality. It is a high-impact way to ask for forever while surrounded by stunning views and unforgettable energy.'
    },
    'mountain-view-proposal': {
        'content': 'A mountain view proposal feels peaceful and grand, with nature adding a timeless backdrop to the moment.',
        'story': 'On a ridge or peak, the air feels crisp and the view feels like a reward for the journey you have taken together. It is a proposal full of quiet awe, deep emotion and the beauty of taking a step forward together.'
    },
    'snowfall-proposal': {
        'content': 'A snowfall proposal creates a cozy, fairytale moment where warmth and winter beauty meet.',
        'story': 'Soft snowflakes falling around you turn the scene into a quiet, magical memory. The contrast between chilly air and the warmth in your heart makes the moment feel especially tender and unforgettable.'
    },
    'bookstore-proposal': {
        'content': 'A bookstore proposal is intellectual, nostalgic and full of gentle charm as stories and romance come together.',
        'story': 'Hiding the ring among books or guiding them through meaningful shelves makes the moment feel clever and heartwarming. It is a quiet proposal that feels meaningful because it is built around shared interests and thoughtful detail.'
    },
    'starry-night-proposal': {
        'content': 'A starry night proposal feels peaceful and expansive, with the sky above adding a sense of wonder to the moment.',
        'story': 'Lying back under glittering stars gives the moment a calm, intimate quality. It is one of those rare proposals that feels both small and infinite, like the promise is written into the sky itself.'
    },
    'museum-proposal': {
        'content': 'A museum proposal is cultured and elegant, with art and atmosphere elevating the romantic surprise.',
        'story': 'Wandering through galleries before arriving at the proposal makes the moment feel thoughtful and refined. It is a quiet, sophisticated way to choose forever in a setting that honors beauty and shared curiosity.'
    },
    'private-island-proposal': {
        'content': 'A private island proposal is exclusive and dreamy, with paradise surrounding your most important moment.',
        'story': 'A secret island feels like a world made for just the two of you, and the proposal becomes part of that rare escape. The combination of privacy, luxury and natural beauty makes the memory feel deeply special.'
    },
    'aquarium-proposal': {
        'content': 'An aquarium proposal adds underwater wonder to romance, with aquatic lights and marine life creating a peaceful mood.',
        'story': 'The blue glow of the tanks and slow movement of sea creatures make the moment feel serene and slightly surreal. It is a proposal that combines quiet beauty with the thrill of doing something unexpected and memorable.'
    },
    'campfire-proposal': {
        'content': 'A campfire proposal feels warm, cozy and connected, with the flames creating an intimate atmosphere.',
        'story': 'The crackle of fire and the smell of wood make the setting feel grounded and honest. It is a proposal built for sharing stories, laughter and quiet moments under the open sky.'
    },
    'sunflower-field-proposal': {
        'content': 'A sunflower field proposal brings sunshine and happiness into the moment, with bright blooms all around.',
        'story': 'Walking through towering yellow flowers feels joyful and slightly surreal, like a smile made visible. It is a cheerful proposal that makes the memory feel light, hopeful and full of warmth.'
    },
    'boat-lake-proposal': {
        'content': 'A boat lake proposal is calm and romantic, with quiet water and a gentle setting that feels beautifully private.',
        'story': 'Floating together on a lake as the sun lowers creates a peaceful moment full of soft reflection. The stillness of the water makes the proposal feel quiet, sincere and full of shared possibility.'
    },
    'library-proposal': {
        'content': 'A library proposal is thoughtful and intimate, with books creating a warm, classic backdrop for the moment.',
        'story': 'Finding a hidden ring among pages or leading them to a meaningful shelf feels clever and heartfelt. It is a proposal that honors your story and the quiet comfort of being together in a place you love.'
    },
    'hot-air-balloon-proposal': {
        'content': 'A hot air balloon proposal feels adventurous and romantic, with the rising view adding exhilaration to the moment.',
        'story': 'As the balloon lifts, the world below shifts and the proposal feels like a new horizon opening up. It is a dramatic, tender way to ask a big question while floating above the place you call yours.'
    },
}

path = Path('src/data/proposalIdeas.ts')
text = path.read_text(encoding='utf-8')
lines = text.splitlines()
new_lines = []
current_slug = None
expect_replace = None
for line in lines:
    stripped = line.strip()
    if stripped.startswith('slug:'):
        current_slug = stripped.split(':', 1)[1].strip().strip('"').strip(',')
        expect_replace = None
        new_lines.append(line)
        continue
    if current_slug in updates and stripped == 'content:':
        expect_replace = 'content'
        new_lines.append(line)
        continue
    if current_slug in updates and stripped == 'story:':
        expect_replace = 'story'
        new_lines.append(line)
        continue
    if expect_replace and line.strip().startswith('"') and line.strip().endswith('",'):
        new_text = updates[current_slug][expect_replace]
        indent = line[:len(line) - len(line.lstrip())]
        new_lines.append(f'{indent}"{new_text}",')
        expect_replace = None
        continue
    new_lines.append(line)

path.write_text("\n".join(new_lines) + "\n", encoding='utf-8')
print('updated', path)
