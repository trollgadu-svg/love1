import re

path = 'src/data/proposalIdeas.ts'
with open(path, 'r', encoding='utf-8') as f:
    text = f.read()

# Find top-level object spans in the proposalIdeas array
objects = []

in_string = False
string_char = ''
escaped = False
depth = 0
obj_start = -1
for i, ch in enumerate(text):
    if in_string:
        if escaped:
            escaped = False
        elif ch == '\\':
            escaped = True
        elif ch == string_char:
            in_string = False
    else:
        if ch in '"\'`':
            in_string = True
            string_char = ch
        elif ch == '{':
            if depth == 0:
                obj_start = i
            depth += 1
        elif ch == '}':
            depth -= 1
            if depth == 0 and obj_start != -1:
                objects.append((obj_start, i + 1))
                obj_start = -1

if not objects:
    raise SystemExit('No objects found in proposalIdeas.ts')

# Only keep objects inside the array, after 'export const proposalIdeas: ProposalIdea[] = ['
array_start = text.find('export const proposalIdeas: ProposalIdea[] = [')
if array_start == -1:
    raise SystemExit('Could not find proposalIdeas array declaration')
array_open = text.find('[', array_start)
array_close = text.rfind(']')
valid_objects = [obj for obj in objects if obj[0] > array_open and obj[1] < array_close]

if not valid_objects:
    raise SystemExit('No valid proposal objects found')

new_text_parts = []
last = 0
added = 0

def generate_block(title, category):
    title = title.replace('"', '')
    category = category.replace('"', '')
    return f"\n  planningGuide: `\nHow To Plan A {title}\n\nStart with the location, because the right setting is the foundation of every memorable {category.lower()}. Choose a place that feels personal, cinematic and easy to manage. Consider privacy, ease of access, lighting, and timing before committing to the final spot.\n\nBuild a timeline around the key moment. For any sunset-focused idea, arrive early to allow vendors to complete the setup, and aim to begin the proposal in the final golden minutes before dusk. Confirm arrival windows with vendors, photographers, and any live performers so the evening flows without stress.\n\nThink through weather and backup plans. If your idea involves an outdoor location, have an alternate indoor or covered option ready, and keep communication clear with the team that is helping you. A good backup plan keeps the evening feeling calm even if the weather changes.\n\nPlan photography carefully. Decide whether you want a hidden photographer, a drone shoot, or a staged photo session after the moment. Share the key moments you want captured — the arrival, the ring reveal, the reaction, and the celebration afterward.\n\nChoose decor and details that support the mood. Whether it is candles, flowers, lanterns, soft fabrics or a luxury picnic setup, use a cohesive palette and avoid clutter. The best proposals feel elegant and natural, not overly busy.\n\nFinalize the moment with meaningful touches. Keep the ring hidden safely, prepare a speech from the heart, and make sure the first minutes after the question are ready for celebration. When your plan includes location, timing, backup, photography, decor and emotion working together, the result feels unforgettable.\n`,\n  destinationGuide: `\nBest Places For A {title}\n\nChoose destinations that match the mood of your {category.lower()}. Look for locations with a scenic backdrop, privacy, and a natural sense of romance.\n\nSelect a place that offers both atmosphere and easy logistics. For beach-related ideas, prioritize private coves and resort beaches. For city or rooftop ideas, choose dramatic skyline views and comfortable access. When you choose the right destination, the proposal feels effortless and cinematic.\n`,\n  costGuide: `\nHow Much Does A {title} Cost?\n\nBudget Proposal\nA meaningful proposal can start in the $200-$500 range with a simple setup, warm lighting, and a strong sense of atmosphere. Focus on the heart of the moment rather than lavish details.\n\nMid Range\nBetween $500-$2,000, you can add professional styling, better florals, a dedicated photographer, and a more polished location setup. This range is ideal for a balanced romantic experience.\n\nLuxury\nA luxury proposal typically falls between $2,000 and $10,000. Expect private access, premium decor, live music, upgraded photography, and a custom celebration that feels highly personalized.\n\nUltra Luxury\nAbove $10,000, your experience can include private villas, yachts, full production support, bespoke floral designs, and concierge planning. Every detail is curated to feel extraordinary.\n`,\n  photographyGuide: `\nBest Photo Ideas For A {title}\n\nCapture the arrival and the anticipation by photographing the path to the proposal area. Movement and natural emotion make these images feel alive.\n\nPhotograph the ring reveal and the reaction. These moments are the core emotional images that will be cherished forever.\n\nUse dramatic lighting when possible. Silhouettes, golden hour portraits, and soft candlelit shots help the memory feel cinematic.\n\nDon’t forget the details. Photos of the decor, the ring, the setup, and the celebration afterward complete the story.\n`,\n  decorationGuide: `\nDecoration Ideas For A {title}\n\nKeep decoration elegant and intentional. Use a few strong elements that support the mood rather than filling the space with too many details.\n\nA flower pathway, fairy lights, candles, a luxury picnic, or a romantic arch all work beautifully depending on the idea. Match the style to the location and the couple’s preferences.\n\nTonight’s decorations should help the setting feel special while leaving room for the moment to breathe.\n`,\n  proposalSpeechExtended: `\nFull Proposal Speech\n\nThe most powerful speech begins with honesty. Talk about the moment you realized this person was the one you wanted to spend your life with, and the way your relationship has grown through ordinary moments.\n\nDescribe how this location, this evening, and this proposal reflect the future you want together. Use imagery that matches the setting — whether it is sunset light, city views, soft home glow, or the quiet of nature.\n\nPromise to keep choosing each other in the everyday and the extraordinary. Let your words be rooted in your shared story, and speak with confidence about the life you want to build together.\n\nWhen you ask the question, keep it clear and sincere. Let the moment breathe, and trust that the feelings you have built over time will make the answer feel natural and unforgettable.\n`,\n  luxuryExperience: `\nHow To Turn This Into A Luxury Proposal\n\nElevate the moment with premium service and thoughtful details. A private chef, a live musician, discreet photography, or a luxury lounge setup can make the evening feel extraordinary without losing intimacy.\n\nFocus on experiences that feel personal. The luxury element should support the story, not overwhelm it. Quality materials, beautiful lighting, and calm service help the proposal feel seamless.\n\nEvery luxury detail should be chosen for the couple. The goal is to create an experience that feels memorable, polished, and deeply connected to the relationship.\n`,\n  mistakesToAvoidGuide: `\nMistakes To Avoid\n\nChoosing a crowded location can ruin the intimacy of the moment. Prioritize privacy and a quiet environment.\n\nNot planning for weather or logistics can create last-minute stress. Have a backup plan and keep the timeline organized.\n\nIgnoring lighting and photography makes it harder to capture the memory. Add soft, warm lighting and brief photo moments to preserve the emotion.\n\nOvercomplicating the decor can distract from the proposal itself. Keep the styling elegant and focused on the moment.\n`,\n  afterProposalGuide: `\nWhat To Do After The Proposal\n\nCelebrate the new engagement with a quiet toast, a romantic meal, or a brief walk together. The first moments after the answer should feel relaxed and joyful.\n\nTake photos, call the people you care about if you want to share the news, and enjoy the feeling of having just made a lifelong promise.\n\nA thoughtful after-proposal plan helps the evening feel complete and leaves the couple excited for the future.\n`,\n  faqExtended: [\n    {\n      question: "What is the best time of day for this proposal?",\n      answer: "Golden hour and sunset are ideal for romantic lighting, but the best time also depends on your location, weather, and the pace you want for the evening."\n    },\n    {\n      question: "How far in advance should I plan this proposal?",\n      answer: "Plan at least three to four weeks ahead for locations, vendors and backup options. More popular destinations may require even earlier booking."\n    },\n    {\n      question: "Should I hire a photographer?",\n      answer: "Yes. Photography captures the emotion and details of the proposal, allowing you to relive the moment later. Hidden photographers are often the best choice for surprises."\n    },\n    {\n      question: "How do I keep the proposal a surprise?",\n      answer: "Limit the planning details to a small trusted team, use a believable excuse for the outing, and keep the ring separate until the final moment."\n    },\n    {\n      question: "What should I wear?",\n      answer: "Choose outfits that are comfortable, weather-appropriate, and photo-friendly. Neutral tones, soft textures, and layers are often the best choice."\n    },\n    {\n      question: "Do I need a backup plan?",\n      answer: "Yes. Weather, timing, or venue access can change quickly, so have an indoor or alternate plan ready to keep the evening feeling smooth."\n    },\n    {\n      question: "How can I make this proposal feel personal?",\n      answer: "Focus on the couple’s shared story, meaningful details, and the things that matter most to your partner. Personal touches make the moment feel authentic."\n    },\n    {\n      question: "Should I include music?",\n      answer: "A subtle, curated soundtrack or a live musician can enhance the atmosphere, but keep it gentle enough that your words remain the focus."\n    },\n    {\n      question: "How do I choose the right location?",\n      answer: "Select a place that reflects the couple’s personality, offers privacy, and supports the mood you want: romantic, cinematic, cozy, or luxurious."\n    },\n    {\n      question: "What should I do after they say yes?",\n      answer: "Savor the moment with a toast, photos, or a quiet celebration. The first minutes after the proposal are the best time to enjoy the new engagement together."\n    },\n  ],\n`;
}

for obj_start, obj_end in valid_objects:
    obj_text = text[obj_start:obj_end]
    if 'planningGuide:' in obj_text:
        continue
    title_match = re.search(r'title\s*:\s*"([^"]+)"', obj_text)
    category_match = re.search(r'category\s*:\s*"([^"]+)"', obj_text)
    title = title_match.group(1) if title_match else 'Proposal'
    category = category_match.group(1) if category_match else 'Proposal'
    tips_match = re.search(r'tips\s*:\s*\[[\s\S]*?\]\s*,\n', obj_text)
    if not tips_match:
        raise SystemExit(f'tips array not found for object starting with title {title}')
    insert_pos = tips_match.end()
    obj_text = obj_text[:insert_pos] + generate_block(title, category) + obj_text[insert_pos:]
    new_text_parts.append(text[last:obj_start])
    new_text_parts.append(obj_text)
    last = obj_end
    added += 1

new_text_parts.append(text[last:])
with open(path, 'w', encoding='utf-8') as f:
    f.write(''.join(new_text_parts))
print(f'Updated {added} proposal objects.')
NODE