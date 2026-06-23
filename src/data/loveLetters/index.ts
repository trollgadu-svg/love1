export interface LoveLetter {
  id: string;
  title: string;
  content: string;
  recipient: string;
  occasion: string;
  tone: string;
  length: "short" | "medium" | "long";
}

export interface CategoryData {
  slug: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  letters: LoveLetter[];
  relatedCategories: { title: string; href: string }[];
  faq: { question: string; answer: string }[];
}

// ──────────────────────────────────────────────────
// LETTERS FOR GIRLFRIEND
// ──────────────────────────────────────────────────

const girlfriendLetters: LoveLetter[] = [
  {
    id: "gf-1",
    title: "The Reason My World Is Brighter",
    recipient: "girlfriend",
    occasion: "just because",
    tone: "romantic",
    length: "long",
    content: `My Dearest Love,

Every morning I wake up and realize how lucky I am to have you in my life. You are the first thought that crosses my mind and the last dream that lingers before I sleep. There is a warmth that spreads through me when I think of you, a quiet certainty that I have found something rare and beautiful.

I remember the morning I first truly saw you. The sunlight was streaming through the kitchen window, catching the dust motes floating in the air, and you were standing there with your coffee cup held in both hands, lost in thought. In that ordinary moment, something extraordinary happened. I realized that I wanted to wake up next to you for the rest of my life.

You have this incredible way of making ordinary moments feel extraordinary. A simple cup of coffee with you becomes the most precious ritual. The way you wrap your fingers around the warm mug, the way you blow gently across the surface before taking a sip, the way you close your eyes for just a second as if savoring not just the coffee but the moment itself. These are the details I have fallen in love with.

Your laughter is my favorite melody. I love the way it starts quietly, then builds until it fills the entire room. I love the way your eyes crinkle at the corners, the way you throw your head back when something truly amuses you. I would do anything to hear that sound.

I love the way you scrunch your nose when you are thinking deeply about something. I love the way you talk in your sleep, mumbling words that I can never quite understand but that I treasure nonetheless. I love how you get excited over little things — a beautiful sunset, a perfectly brewed cup of tea, a new book you have been waiting to read.

You have shown me what love truly means. It is not just about grand gestures or elaborate declarations. It is about the little things. The way you hold my hand when we walk down the street. The way you look at me when you think I am not paying attention, your gaze soft and full of wonder. The way you remember the smallest details I tell you — the name of my childhood pet, the song that makes me emotional, the way I like my eggs in the morning.

I think about our future together and my heart swells with hope. I imagine us growing old together, our hands still intertwined, our laughter still echoing through the halls of our home. I imagine the memories we will create, the challenges we will overcome, the love that will deepen with every passing year.

You are my forever. Every day with you feels like a beautiful dream, and I never want to wake up.

Forever yours,
[Your Name]`,
  },
  {
    id: "gf-2",
    title: "You Make My Heart Skip A Beat",
    recipient: "girlfriend",
    occasion: "romantic",
    tone: "passionate",
    length: "long",
    content: `My Love,

Do you remember the day we met? I still replay that moment in my mind like a scene from my favorite movie. The way the light caught your eyes, revealing flecks of gold I had never seen before. The sound of your voice, gentle and melodic, asking me a question I have long since forgotten but that changed everything. The way you laughed at something I said, and in that instant, I knew my life had changed forever.

I remember every detail of that day with startling clarity. What I was wearing, what the weather was like, the song that was playing in the background. But most of all, I remember you. I remember thinking that you were the most beautiful person I had ever seen, and then discovering that your inner beauty far surpassed your outer grace.

You are everything I never knew I needed. You came into my life and turned it upside down in the most beautiful way. Before you, I thought I understood what it meant to love and be loved. But you showed me a depth of feeling I had never imagined possible.

I love watching you when you talk about your dreams. Your eyes light up with a fire that is absolutely captivating. Your hands move as you describe the future you envision, and I see the determination in every gesture. You never settle for less than you deserve. You chase what you want with a passion that inspires me every single day.

Being with you feels like coming home. Not to a physical place, but to a feeling of completeness. You are my safe place, the one person with whom I can be completely vulnerable without fear of judgment.

I promise to love you fiercely, to support you endlessly, and to stand by you through every storm and every sunshine. Every beat of my heart belongs to you.

With all my love,
[Your Name]`,
  },
  {
    id: "gf-3",
    title: "Thank You For Being You",
    recipient: "girlfriend",
    occasion: "appreciation",
    tone: "grateful",
    length: "long",
    content: `My Beautiful Girlfriend,

I just wanted to write this to say thank you. Not for any specific thing, but for simply being you. In a world that often feels rushed and superficial, you are a breath of fresh air. You are authentic, genuine, and real in a way that is increasingly rare.

Thank you for your patience. I know I am not always easy to love. I have my moods, my stubborn moments, my times when I retreat into myself. But you never push. You wait. You give me space when I need it and pull me close when I am ready.

Thank you for your kindness. I have seen the way you treat everyone around you — with dignity, respect, and genuine care. You go out of your way to help others, often putting their needs before your own. Your heart is one of the most beautiful things about you.

Thank you for the little notes you leave for me. I find them in my lunch bag, on my pillow, tucked into my books. Each one is a small treasure that brightens my day. You have a way with words that makes even the simplest message feel profound.

Thank you for checking on me when I am having a rough day. You seem to sense when something is wrong before I even say anything. You know exactly what I need — sometimes it is a listening ear, sometimes it is a comforting hug, sometimes it is just your presence, quiet and reassuring.

Thank you for believing in us even when things get tough. Relationships are not always smooth sailing, but you have never wavered. You have shown me that love is not about finding a perfect person but about building something beautiful together, imperfect as we both may be.

You have this gift of making everyone around you feel special. But I am the luckiest because I get to be the one you love. I do not say it enough, but I appreciate every single thing you do.

I love you more than words can express.

Yours always,
[Your Name]`,
  },
  {
    id: "gf-4",
    title: "Every Love Song Reminds Me Of You",
    recipient: "girlfriend",
    occasion: "romantic",
    tone: "romantic",
    length: "long",
    content: `My Darling,

I was driving today and a song came on the radio — one of those love songs that talk about finding your soulmate. And I could not help but smile because it described exactly how I feel about you. Every note seemed to capture a piece of my heart that belongs to you.

It is funny how music works that way. Before you, love songs were just pleasant melodies with nice lyrics. But now, every love song has become our song. Each one tells a different part of our story. The upbeat ones remind me of our adventures together, the slow ones capture the quiet intimacy of our evenings, the emotional ones speak to the depth of what we share.

Every love song, every romantic movie, every beautiful sunset — they all remind me of you. You have become the lens through which I see all the beauty in this world. When I watch a sunset now, I think about how its colors cannot compare to the light in your eyes.

I think about our future together and my heart fills with so much joy that I feel it might burst. The idea of building a home with you fills me with excitement. I imagine us choosing furniture together, arguing playfully over paint colors, creating a space that reflects both of our personalities. I imagine us traveling the world together, creating memories in every city.

You are not just my girlfriend. You are my best friend, the first person I want to share my news with. You are my confidante, the one I trust with my deepest fears and highest hopes. You are my partner in crime, the one who makes even the most mundane errands feel like an adventure.

With you, I have discovered parts of myself I never knew existed. You have brought out a tenderness, a vulnerability, a depth of feeling that had been sleeping inside me.

I love you to the moon and back, today, tomorrow, and always.

All my love,
[Your Name]`,
  },
  {
    id: "gf-5",
    title: "You Are My Greatest Adventure",
    recipient: "girlfriend",
    occasion: "just because",
    tone: "playful",
    length: "long",
    content: `Hey Beautiful,

Life with you is the greatest adventure I have ever been on. Every day brings something new — a new laugh, a new memory, a new reason to fall in love with you all over again. It is like we are explorers charting unknown territories, except our map is made of shared experiences and our treasure is the love we build together.

I love our silly moments. The inside jokes that make us laugh until our stomachs hurt, even though no one else would understand them. The random dance parties in the kitchen while dinner is cooking. The way we finish each other's sentences, sometimes at the exact same time, and then look at each other in amazement.

I love our deep conversations. The ones that last until the early hours of the morning, where we talk about our dreams, our fears, our hopes for the future. The ones where we challenge each other's perspectives and grow together.

You have made me realize that love is not just about the big moments. It is about the everyday magic we create together. It is in the way we share a pizza, arguing about whether pineapple belongs on it. It is in the way we binge-watch our favorite shows, curled up on the couch under a blanket. It is in the way we argue about whose turn it is to pick the restaurant, only to end up at our usual place anyway.

I love our traditions. The way we celebrate small victories with ice cream. The way we have a special handshake that only we know. The way we have designated movie nights and lazy Sundays. These rituals are the heartbeat of our relationship.

Thank you for being my partner in this beautiful journey called life. I cannot wait to see what adventures await us.

I love you more than all the stars in the sky.

Yours,
[Your Name]`,
  },
  {
    id: "gf-6",
    title: "The Day You Said Yes Changed Everything",
    recipient: "girlfriend",
    occasion: "anniversary",
    tone: "reflective",
    length: "long",
    content: `My Love,

I will never forget the day you said yes. Not to a proposal, but to a first date. To giving us a chance. It was a moment that seemed so small at the time, but in retrospect, it was the turning point of my entire life.

I remember how nervous I was when I asked you out. My heart was pounding so loudly I was sure you could hear it. I had rehearsed what I wanted to say a dozen times, but when the moment came, all my carefully planned words flew out of my head. I stumbled through my invitation, probably looking like a complete fool. But you smiled, and you said yes.

That yes set in motion a chain of events that has led us here, to this beautiful place in our relationship. Every moment since then has been a gift. Every conversation, every date, every milestone has been building toward something beautiful.

I think about the journey we have taken together. The awkward first date where we discovered we had nothing in common, only to realize we had everything in common where it mattered. The first time we held hands, both of us nervous and excited. The first time we said I love you, those words carrying so much weight and promise.

You have been my constant through all of life's changes. When I lost my job, you were there with unwavering support. When I achieved my goals, you celebrated with genuine joy. When I doubted myself, you reminded me of my worth.

Thank you for saying yes that day. Thank you for giving us a chance. Thank you for choosing me every single day since then. You are the best decision I have ever made.

Forever yours,
[Your Name]`,
  },
  {
    id: "gf-7",
    title: "To The Girl Who Stole My Heart",
    recipient: "girlfriend",
    occasion: "valentine's day",
    tone: "passionate",
    length: "long",
    content: `To The Girl Who Stole My Heart,

I never believed in love at first sight. It seemed like a concept invented by poets and screenwriters, a romantic ideal that had no place in the real world. And then I met you, and everything I thought I knew was turned upside down.

You did not just steal my heart. You walked into my life with your gentle smile and warm eyes, and you quietly, effortlessly, became the center of my universe. I did not even realize it was happening until one day I looked at you and understood that my life had been divided into two parts — before you and after you.

Before you, I thought I knew what happiness was. After you, I realized I had only been experiencing a shadow of it. You brought color to a world I did not even realize was gray. You brought music to a silence I had grown accustomed to.

I love the way your mind works. The way you see solutions where I see problems. The way you find beauty in unexpected places. The way you think deeply about things that others gloss over. Your intelligence is one of the most attractive things about you.

I love your strength. You have faced challenges that would have broken many people, and yet you stand tall. You carry your battles with grace, never complaining, always moving forward. Your resilience inspires me to be stronger.

You are the most incredible person I have ever known. Every day with you is a reminder of how lucky I am.

With all the love in my heart,
[Your Name]`,
  },
  {
    id: "gf-8",
    title: "You Make Me Want To Be A Better Man",
    recipient: "girlfriend",
    occasion: "inspirational",
    tone: "emotional",
    length: "long",
    content: `My Love,

I need you to know something. Before you came into my life, I was content with being average. I went through the motions, did what was expected, and never really pushed myself to be more. I did not realize I was settling for less than I was capable of.

Then you came along, and something shifted inside me. You made me want to be better. Not because you asked me to, not because you expected it, but because being with you made me see what I could become. You looked at me and saw potential that I had never seen in myself.

I started working harder because I wanted to build a future worthy of you. I started taking better care of myself because I wanted to be around for as long as possible to love you. I started pursuing my dreams with more passion because you showed me what it looks like to chase what you want.

You inspire me every single day. Watching you navigate life with such grace and determination makes me want to rise to the occasion. You do not even realize the effect you have on me. You just exist, being your amazing self, and it makes me want to be the best version of myself.

I want to be the man you deserve. I want to be strong enough to protect you, gentle enough to hold you, wise enough to guide you, and humble enough to learn from you.

Thank you for making me want to be better. Thank you for seeing the best in me even when I could not see it myself.

Yours, always striving to be better,
[Your Name]`,
  },
  {
    id: "gf-9",
    title: "The Little Things I Love About You",
    recipient: "girlfriend",
    occasion: "just because",
    tone: "tender",
    length: "long",
    content: `My Darling Girlfriend,

I was sitting alone today, thinking about you, and I started making a mental list of all the little things I love about you. Not the big, obvious things — though I love those too — but the small, subtle details that make you uniquely you.

I love the way you hum when you are doing something that requires concentration. It is barely audible, just a gentle melody that escapes your lips without you even realizing it. I have never told you this, but I find myself listening for it when we are in different rooms.

I love the way you organize your bookshelf. Not alphabetically, not by genre, but by the emotional impact each book had on you. You have explained your system to me before, and I still do not fully understand it, but I love that it exists.

I love the way you get excited about the first snowfall of winter. You press your face against the window like a child, your breath fogging the glass, a look of pure wonder on your face. In those moments, I see the magic that still lives inside you.

I love the way you talk to animals. You give them voices and personalities, creating elaborate stories about their lives. I have heard you apologize to a squirrel for startling it and compliment a pigeon on its feathers.

I love the way you dance when you think no one is watching. In the kitchen while cooking, in the living room while cleaning, in the bathroom while getting ready. It is not choreographed or graceful, but it is joyful and free.

These little things are the details that make up the portrait of who you are. They are the reasons I fall in love with you more every day.

I love you, all of you, every beautiful detail.

Yours completely,
[Your Name]`,
  },
  {
    id: "gf-10",
    title: "You Are My Home And My Horizon",
    recipient: "girlfriend",
    occasion: "future",
    tone: "romantic",
    length: "long",
    content: `My Love,

I have been thinking a lot about the concept of home lately. Before you, home was just a place where I kept my things and slept at night. It had walls and a roof and an address, but it did not have a heart.

Then you came into my life, and I discovered that home is not a place at all. It is a feeling. It is the way I feel when I walk through the door and see your face light up. It is the comfort of falling asleep next to you and the security of waking up in your arms.

You are my home. But you are also my horizon. You are the future I am walking toward, the destination I am heading to. Every goal I set, every dream I pursue, every step I take is guided by the vision of a life with you.

I imagine our future together in vivid detail. I see us in a cozy home filled with laughter and love. I see us cooking together in a kitchen that is too small but somehow perfect. I see us curled up on a couch that has seen better days but holds the imprint of countless hours of togetherness.

I see us traveling to places we have only dreamed of. Standing on mountaintops, walking through ancient streets, watching sunsets over unfamiliar horizons. I see us collecting memories like treasures, building a scrapbook of a life well lived.

I see us growing old together, our hands still intertwined, our love still burning bright. I see us telling stories to our grandchildren, the same stories they will have heard a hundred times but will still ask for.

You are my home, my horizon, my everything.

Forever yours,
[Your Name]`,
  },
];

// ──────────────────────────────────────────────────
// LETTERS FOR BOYFRIEND
// ──────────────────────────────────────────────────

const boyfriendLetters: LoveLetter[] = [
  {
    id: "bf-1",
    title: "You Are My Greatest Blessing",
    recipient: "boyfriend",
    occasion: "just because",
    tone: "romantic",
    length: "long",
    content: `My Love,

I was sitting alone today, thinking about how blessed I am to have you in my life. It is not something I take for granted. In a world of billions of people, I found someone who understands me, who makes me laugh, who holds my heart with such gentle care.

I remember the early days of our relationship when I was still getting to know you. Every conversation revealed something new and wonderful about you. Your kindness, your sense of humor, the way you care about the people you love — I found myself falling for you more with each passing day.

You have seen me at my best and my worst, and you have loved me through all of it. When I am having a bad day, you know exactly what I need — whether it is a listening ear, a comforting hug, or just your quiet presence beside me.

I love the way you look at me when you think I am not paying attention. There is a softness in your eyes that makes me feel like the most special person in the world. I love the way you hold my hand, the way you pull me close, the way you kiss my forehead.

Thank you for being my rock. Thank you for never giving up on us. Thank you for being the amazing man that you are.

You are my greatest blessing, and I will never stop being grateful for you.

Forever yours,
[Your Name]`,
  },
  {
    id: "bf-2",
    title: "Every Day With You Is A Gift",
    recipient: "boyfriend",
    occasion: "romantic",
    tone: "romantic",
    length: "long",
    content: `My Dearest Boyfriend,

They say that time flies when you are having fun, but with you, time feels different. Every moment with you is so precious that I want to hold on to each second and never let it go.

I think about all the memories we have created together. Our first date, when I was so nervous I could barely speak. Our first kiss, which was awkward and perfect at the same time. The first time you said you loved me, and my heart felt like it was going to burst with joy.

You have a way of making ordinary moments feel extraordinary. A simple walk in the park becomes an adventure with you. A quiet evening at home becomes the most romantic night of my life. Just being with you makes everything better.

I love your laugh. It is infectious and genuine, and whenever I hear it, I cannot help but smile. I love the way your eyes light up when you talk about something you are passionate about. I love the way you get excited over little things.

When I think about my future, I see you in every picture. I see us growing together, learning together, building a life together. I see us in a cozy home filled with laughter, traveling the world, creating a beautiful life.

Thank you for making every day feel like a gift. I love you more than words can express.

Yours always,
[Your Name]`,
  },
  {
    id: "bf-3",
    title: "You Make Me Feel So Loved",
    recipient: "boyfriend",
    occasion: "appreciation",
    tone: "grateful",
    length: "long",
    content: `My Love,

I do not tell you enough how much I appreciate you. You make me feel so loved every single day, and I want you to know that I notice. I notice every little thing you do to make me happy.

I notice the way you remember the small things — my favorite coffee order, the name of the book I mentioned wanting to read, the way I like my food prepared. It shows me that you listen, that you pay attention, that I matter to you.

I notice the way you check on me when I have had a long day. You ask me how I am feeling, and you genuinely want to know. You give me space when I need it and hold me close when I need comfort.

I notice the way you support my dreams. You encourage me to chase what I want, and you believe in me even when I doubt myself. Your faith in me gives me strength.

I notice the way you protect me — not just physically, but emotionally. You create a safe space where I can be vulnerable without fear of judgment. You have never made me feel silly for my feelings.

Thank you for making me feel so loved, so valued, so cherished. I hope I make you feel the same way.

With all my love,
[Your Name]`,
  },
  {
    id: "bf-4",
    title: "You Are My Best Friend And So Much More",
    recipient: "boyfriend",
    occasion: "just because",
    tone: "tender",
    length: "long",
    content: `My Dearest Boyfriend,

One of my favorite things about our relationship is that you are not just my boyfriend — you are my best friend. You are the first person I want to tell when something happens, the one I turn to when I need advice, the person I can be completely myself around.

With you, I do not have to pretend to be anyone else. I can be silly, serious, messy, or glamorous. I can share my wildest dreams and my deepest fears. You accept all of me, and you love me for who I truly am.

We have so much fun together. Even the most boring errands become enjoyable when you are with me. We can spend hours doing nothing, and it still feels like the best time.

I love our inside jokes. They are our secret language that no one else understands. I love the way we can communicate with just a glance. I love that we have built a world that belongs only to us.

But you are also so much more than my best friend. You are my lover, my partner, my everything. The way you hold me, the way you kiss me, the way you make me feel beautiful — it is beyond friendship.

You are my best friend and the love of my life. I am so lucky to have you.

Yours completely,
[Your Name]`,
  },
  {
    id: "bf-5",
    title: "I Believe In You",
    recipient: "boyfriend",
    occasion: "inspirational",
    tone: "emotional",
    length: "long",
    content: `My Love,

I am writing this because I want you to know something important: I believe in you. With all my heart, I believe in you.

I know there are times when you doubt yourself. Times when you question whether you are good enough, strong enough, capable enough. I want you to know that you are all of those things and more.

I have watched you overcome challenges that would have stopped many people. I have seen you work hard, push through difficulties, and come out stronger on the other side. Your resilience is one of the things I admire most about you.

You have so many gifts. Your intelligence, your creativity, your determination, your kindness. These qualities make you who you are, and they will take you wherever you want to go.

When you feel like giving up, remember how far you have come. Remember all the things you have already achieved. Remember that you have people who love you and believe in you.

I will always be your biggest cheerleader. I will always believe in you, even when you find it hard to believe in yourself. I am here to remind you of how amazing you are.

You have this. I know you do.

With all my faith in you,
[Your Name]`,
  },
  {
    id: "bf-6",
    title: "Thank You For Choosing Me",
    recipient: "boyfriend",
    occasion: "anniversary",
    tone: "reflective",
    length: "long",
    content: `My Love,

I was thinking back to the day we became official, and I remember thinking that I was the luckiest person in the world. That feeling has never gone away. Every day, I wake up grateful that you chose me.

Thank you for choosing me when you could have chosen anyone else. Thank you for seeing something special in me and for deciding that I was worth investing your heart in.

Thank you for choosing me on the hard days. The days when I am not at my best, when I am moody or difficult. You do not run away. You stay. You hold on. You choose love even when it is not easy.

Thank you for choosing me every single day since then. Love is not a one-time decision — it is a series of choices made over and over again. You choose to love me, to support me, to be patient with me.

I choose you too. I choose you today, tomorrow, and for the rest of my life. There is no one else I would rather be with.

Thank you for choosing me. It is the greatest gift anyone has ever given me.

Forever yours,
[Your Name]`,
  },
  {
    id: "bf-7",
    title: "You Are My Safe Place",
    recipient: "boyfriend",
    occasion: "just because",
    tone: "emotional",
    length: "long",
    content: `My Love,

You are my safe place. In a world that can be chaotic and overwhelming, you are the calm in my storm. When everything else feels uncertain, I am certain of one thing — your love.

With you, I can let down my guard. I do not have to be strong all the time. I can cry on your shoulder, share my insecurities, and admit when I am struggling. You never judge me for it. You just hold me and tell me everything will be okay.

You have created a space where I can be completely vulnerable, and that is a gift I will never take for granted. In your arms, I feel protected. In your presence, I feel at peace.

You are the person I run to, not the person I run from. When life gets hard, I do not push you away — I pull you closer because I know that together, we can face anything.

Thank you for being my safe place. Thank you for making me feel so secure in your love.

I love you more than you will ever know.

Yours,
[Your Name]`,
  },
  {
    id: "bf-8",
    title: "The Adventures We Share",
    recipient: "boyfriend",
    occasion: "just because",
    tone: "playful",
    length: "long",
    content: `Hey Handsome,

Life with you is one big adventure, and I love every minute of it. From our spontaneous road trips to our lazy movie marathons, every moment with you is a memory I treasure.

I love how we can turn the simplest things into an adventure. Remember that time we tried to cook a new recipe and it turned into a flour fight? Or when we got lost on our way to a new restaurant and ended up finding the most amazing little cafe? These moments are the ones I will remember forever.

You bring out the spontaneous side of me. With you, I am more willing to say yes to new experiences. I try things I would never have tried before. You make me braver just by being by my side.

I love our traditions — the places we always go, the shows we binge together, the way we celebrate small victories. These little rituals are the heartbeat of our relationship.

Thank you for filling my life with laughter and adventure. Life with you is never boring, and I would not have it any other way.

Here is to many more adventures together!

All my love,
[Your Name]`,
  },
  {
    id: "bf-9",
    title: "The Little Things I Treasure About You",
    recipient: "boyfriend",
    occasion: "appreciation",
    tone: "tender",
    length: "long",
    content: `My Dearest,

I was thinking today about all the little things I love about you. Not the big, obvious things, but the small details that make you who you are.

I love the way you hum when you are concentrating on something. You probably do not even realize you do it, but I notice, and it makes me smile.

I love the way you talk about your passions. Your eyes light up, and you get so animated. I could listen to you talk about your interests for hours.

I love the way you are with animals. You are so gentle and kind. The way you stop to pet every dog we pass, the way you talk to cats as if they understand every word.

I love the way you take care of yourself — the way you make your coffee in the morning, the way you hum in the shower, the way you have your own little rituals.

I love the way you reach for me in the middle of the night. Even in your sleep, you want me close. It is the most reassuring feeling in the world.

These little things are the reasons I fall in love with you more every day. They are the details that make you uniquely you.

I love you, every single part of you.

Yours,
[Your Name]`,
  },
  {
    id: "bf-10",
    title: "My Future Is With You",
    recipient: "boyfriend",
    occasion: "future",
    tone: "romantic",
    length: "long",
    content: `My Love,

I have been thinking a lot about the future lately. And I realize that in every version of the future I imagine, you are there.

I see us building a life together. A home filled with laughter, love, and warmth. I see us cooking together in the kitchen, dancing in the living room, falling asleep in each other's arms.

I see us traveling to places we have dreamed about. Standing on mountaintops, walking through ancient streets, watching sunsets over the ocean. I see us collecting memories in every corner of the world.

I see us growing together. Learning together, evolving together. Supporting each other through life's challenges and celebrating each other's victories. I see us becoming the best versions of ourselves.

I see us raising a family if that is what we choose. I see you as an amazing father, patient and loving. I see our home overflowing with the same love that we share.

I see us growing old together. Our hands still intertwined, our love still strong. I see us looking back on our life together with gratitude and forward to whatever time we have left.

My future is with you. I do not know all the details, but I know that much.

I love you, today, tomorrow, and always.

Yours, forever and always,
[Your Name]`,
  },
];

// ──────────────────────────────────────────────────
// LETTERS FOR WIFE
// ──────────────────────────────────────────────────

const wifeLetters: LoveLetter[] = [
  {
    id: "wife-1",
    title: "To My Beautiful Wife, My Forever Partner",
    recipient: "wife",
    occasion: "anniversary",
    tone: "romantic",
    length: "long",
    content: `My Beloved Wife,

I still remember the day you walked down the aisle toward me. In my memory, time slows down, and I see every detail with perfect clarity. The way the light caught your dress, making you look almost ethereal. The smile on your face, radiant and full of love. The way my heart pounded so loudly I was sure everyone could hear it.

In that moment, I made a silent promise to love you, honor you, and cherish you for the rest of my life. What I did not know then was how easy it would be to keep that promise. Loving you has never felt like work. It has felt like the most natural, effortless thing in the world.

You have been my partner in every sense of the word. You have stood beside me through triumphs and trials. You have celebrated my successes with genuine joy and held my hand through my failures. You have believed in me when I doubted myself.

I love watching you as a wife. The way you take care of our home, creating a space of warmth and comfort. The way you care for me, anticipating my needs before I even express them. The way you have grown into the role of wife with such grace.

Thank you for walking through life with me. Thank you for being my wife, my partner, my best friend.

I love you more today than I did on our wedding day.

Your devoted husband,
[Your Name]`,
  },
  {
    id: "wife-2",
    title: "You Are The Best Decision I Ever Made",
    recipient: "wife",
    occasion: "just because",
    tone: "reflective",
    length: "long",
    content: `My Dearest Wife,

I have made a lot of decisions in my life. Some were good, some were bad, and most were somewhere in between. But there is one decision that stands above all others — choosing you.

I chose you when I asked you on our first date, nervous and hopeful. I chose you when I got down on one knee and asked you to be my wife. I chose you on our wedding day, making vows I meant with my whole heart. And I keep choosing you. Every morning when I wake up next to you, I choose you. Every night when I fall asleep with you in my arms, I choose you.

Being married to you has taught me so much about love. I have learned that love is not just a feeling — it is a commitment. It is staying when it would be easier to leave. It is fighting for the relationship when it would be easier to give up.

I have learned that marriage is not about finding someone perfect, but about building something beautiful together. We have our flaws, our quirks, our moments of weakness. But together, we create something greater than the sum of its parts.

You have made me a better person. Your patience has taught me patience. Your kindness has inspired kindness in me. Your strength has shown me what resilience looks like.

I love you, not just for who you are, but for who I become when I am with you.

Forever yours,
[Your Name]`,
  },
  {
    id: "wife-3",
    title: "The Woman Who Made My Life Complete",
    recipient: "wife",
    occasion: "gratitude",
    tone: "emotional",
    length: "long",
    content: `My Love,

There are moments in life when you realize that everything has changed, and you are grateful for it. For me, that moment was the day I married you. From that day forward, my life was no longer just mine. It became ours. And in that transformation, I found a completeness I had never known.

You have filled spaces in my life I did not even know were empty. Before you, I thought I was content. I had my routines, my comfortable solitude. But you came along and showed me that what I had was not contentment — it was settlement. I had settled for a life that was fine, not realizing it could be extraordinary.

You brought adventure into my world. You showed me new ways of thinking, new ways of experiencing life. You encouraged me to try things I would never have considered, to become someone I would never have become without you.

You brought depth to my emotions. Before you, I experienced happiness, sadness, anger, joy. But with you, I have experienced profound love, soul-deep connection, the kind of joy that makes your heart ache with its beauty.

You brought meaning to my existence. Building a life with you, supporting your dreams, sharing in your joys and sorrows — these have given my life a richness I never imagined.

I wake up every morning grateful that I get to call you my wife.

With all my love, forever,
[Your Name]`,
  },
  {
    id: "wife-4",
    title: "The Little Joys Of Growing Old With You",
    recipient: "wife",
    occasion: "reflection",
    tone: "tender",
    length: "long",
    content: `My Darling Wife,

There is a quiet beauty in growing old with someone. It is not the stuff of grand romantic gestures or dramatic declarations. It is found in the small, everyday moments that accumulate over years into a lifetime of shared experience.

I see it in the way we have developed our own language over the years. The shorthand phrases that carry whole conversations. The glances that communicate entire paragraphs. The inside jokes that still make us laugh.

I see it in the way we have learned to navigate each other's moods. I know when you need space and when you need comfort. You know when I need to talk and when I just need silence. We have become students of each other.

I see it in the routines we have built together. Our morning coffee ritual, where we sit together before the world demands our attention. Our Sunday tradition of reading the paper and lingering over breakfast.

I see it in the memories we have collected. The vacations that became legendary. The holidays that were chaos and joy in equal measure. The ordinary days that, in retrospect, were the most precious of all.

Growing old with you is the greatest privilege of my life. Watching the years add to your beauty, your wisdom, your grace. Knowing that every laugh line tells a story that we wrote together.

Yours, through all the years,
[Your Name]`,
  },
  {
    id: "wife-5",
    title: "Why I Still Get Butterflies Around You",
    recipient: "wife",
    occasion: "romantic",
    tone: "romantic",
    length: "long",
    content: `My Beautiful Wife,

People say that the butterflies fade with time, that the initial spark of a relationship settles into a comfortable warmth. And while I love the comfort and security of our marriage, I have to tell you — I still get butterflies around you.

It happens at the most unexpected moments. Like when you walk into a room and I catch sight of you, and for a second, I see you the way I did when we first met. My heart skips a beat.

It happens when you laugh at something I say, and I feel that rush of joy that comes from making you happy. Your laugh is still my favorite sound.

It happens when you look at me in a certain way, your eyes soft and full of love. After all these years, you still look at me like I matter.

It happens when you reach for my hand, or when you rest your head on my shoulder, or when you kiss me goodbye. These small gestures of affection still make my heart flutter.

I think the reason the butterflies have never gone away is that I have never stopped appreciating you. I have never taken you for granted. I know how blessed I am to have you.

You are still the most beautiful woman I have ever seen. Your beauty has only deepened with time.

Forever yours,
[Your Name]`,
  },
  {
    id: "wife-6",
    title: "Thank You For Building This Life With Me",
    recipient: "wife",
    occasion: "gratitude",
    tone: "reflective",
    length: "long",
    content: `My Love,

I was looking through old photographs today, and I found myself overwhelmed with emotion. There we were, years ago, young and hopeful. We had dreams and plans and ideas about the future. And looking at where we are now, I realize that we have built something far more beautiful than we could have imagined.

We built a home together. Not just a house where we live, but a sanctuary where love lives. Every room holds memories — the kitchen where we have cooked countless meals together, the living room where we have spent lazy Sundays, the bedroom where we have shared our deepest thoughts.

We built a partnership. A collaboration of equals who support each other, challenge each other, and grow together. We have learned to communicate, to compromise, to forgive. We have created a relationship that can weather any storm.

We built a life. A rich, full, beautiful life. We have traveled and explored. We have worked and achieved. We have created memories that I will treasure forever.

And we did it all together. Every step of the way, you were beside me.

Thank you for not giving up when things got hard. Thank you for believing in us when doubt crept in. Thank you for being my wife.

With endless gratitude,
[Your Name]`,
  },
  {
    id: "wife-7",
    title: "You Will Be An Amazing Mother",
    recipient: "wife",
    occasion: "family",
    tone: "emotional",
    length: "long",
    content: `My Dearest Wife,

There is a side of you that I never tire of watching. It is the side that emerges when you are nurturing, caring, loving. It is the side that will make you an incredible mother.

I watch you with our nieces and nephews, with our friends' children. I see the way you kneel down to their level when you talk to them. The patience you have when they ask endless questions. The joy in your eyes when you make them laugh.

In those moments, I catch a glimpse of the mother you will be. And my heart swells with love.

You will be the mother who reads bedtime stories with different voices for each character. Who builds blanket forts on rainy days. Who kisses scraped knees and makes everything better with a hug.

You will teach our children what really matters. Not success or status, but integrity, compassion, and love. You will show them by example what it means to be a good person.

I cannot wait to see you hold our child for the first time. I know it will be one of the most beautiful moments of my life.

And I promise to be the best father I can be. I promise to support you, to share the responsibilities, to be present. I promise to be the partner you need.

You are going to be an amazing mother. But even more than that, you are already an amazing wife.

With all my love,
[Your Name]`,
  },
  {
    id: "wife-8",
    title: "Even After All This Time, You Surprise Me",
    recipient: "wife",
    occasion: "just because",
    tone: "playful",
    length: "long",
    content: `My Love,

One of the things I love most about our marriage is that you still surprise me. After all these years, after countless conversations and shared experiences, you still manage to reveal new facets of yourself.

Just the other day, you mentioned a book you had read in college, and I realized I had never heard about it. You described how it had shaped your thinking, and I found myself falling in love with a version of you I had never met.

I love that you are still growing, still evolving. Some people become fixed versions of themselves as they age, but you continue to change and develop. You take up new hobbies, explore new interests, develop new perspectives.

I love that you still have the ability to make me laugh in ways I have never laughed before. Your humor is a gift that keeps giving.

I love that you still challenge me. You do not let me get away with lazy thinking or comfortable assumptions. You push me to grow.

After all these years, I am still discovering you. And that is one of the greatest gifts of our marriage. You are a mystery I will spend my whole life unraveling.

I love you, today and every day.

Your still-surprised husband,
[Your Name]`,
  },
  {
    id: "wife-9",
    title: "You Made Me A Better Man",
    recipient: "wife",
    occasion: "gratitude",
    tone: "emotional",
    length: "long",
    content: `My Beautiful Wife,

I need to tell you something that I do not say nearly enough. You made me a better man. Before I met you, I was a good person. I had values, I had principles. But you took the raw material of who I was and helped shape me into someone far better.

You taught me patience. I used to be quick to anger, quick to frustration. But watching you handle difficult situations with grace showed me a better way.

You taught me vulnerability. Before you, I kept my emotions guarded, afraid that showing weakness would make me less of a man. But you created a safe space where I could let down my walls.

You taught me compassion. Your empathy for others, your willingness to help those in need — these qualities inspired me to be more compassionate myself.

You taught me what love really means. Not the Hollywood version, but the real thing. The kind that requires work, sacrifice, and commitment. The kind that grows deeper with each passing year.

Because of you, I am more patient, more vulnerable, more compassionate, more loving. You have brought out the best in me.

I hope that I have made you a better person too. I hope that our marriage has been a mutual journey of growth.

You made me a better man. And I will spend the rest of my life trying to be the man you deserve.

With all my love and gratitude,
[Your Name]`,
  },
  {
    id: "wife-10",
    title: "To The Woman Who Still Takes My Breath Away",
    recipient: "wife",
    occasion: "romantic",
    tone: "passionate",
    length: "long",
    content: `My Darling Wife,

I have a confession to make. Even after all these years, you still take my breath away. It happened this morning. You were standing in the kitchen, making coffee, wearing one of my old shirts with your hair still messy from sleep. The morning light was streaming through the window, and for a moment, you looked so beautiful that I literally stopped breathing.

You might think that after being married for so long, the passion would fade. You might think that familiarity breeds complacency. But that is not what happened with us.

Yes, we have comfort. Yes, we have routine. But beneath it all, the passion remains. It has transformed, matured, deepened. It is not the frantic passion of new love. It is a steady, burning flame that warms everything around it.

I still desire you. Not just physically, but completely. I desire your company, your conversation, your presence. I desire to make you happy, to see you smile, to hear you laugh.

You are still the most beautiful woman I have ever seen. But your beauty now has layers — the beauty of your face, yes, but also the beauty of your heart, your mind, your soul.

I love you, my darling wife. You still take my breath away.

Forever yours,
[Your Name]`,
  },
];

// ──────────────────────────────────────────────────
// LETTERS FOR HUSBAND
// ──────────────────────────────────────────────────

const husbandLetters: LoveLetter[] = [
  {
    id: "hus-1",
    title: "To The Man Who Holds My Heart",
    recipient: "husband",
    occasion: "just because",
    tone: "romantic",
    length: "long",
    content: `My Beloved Husband,

You are the man who holds my heart. Not in a possessive way, but in a way that speaks of trust and devotion. I have given you my heart freely, knowing that you will handle it with care. I have entrusted you with my vulnerability, my dreams, my deepest self.

I think about the journey that brought us here. The paths we walked before we met, the experiences that shaped us. And I marvel at how perfectly our stories converged. It feels like fate, like the universe conspired to bring us together.

I love the way you lead our family. With strength and gentleness, wisdom and humility. You take your responsibilities seriously, but you never let them weigh you down. You provide for us, protect us, and guide us with a steady hand.

I love the way you make decisions. You are thoughtful and deliberate, considering all perspectives. You value my input and treat me as an equal partner.

I love the way you love me. Fully, consistently, without reservation. You make me feel cherished and valued.

You are the man who holds my heart. And I trust you with it completely.

Yours, now and forever,
[Your Name]`,
  },
  {
    id: "hus-2",
    title: "The Strength Of Your Love Carries Me",
    recipient: "husband",
    occasion: "gratitude",
    tone: "emotional",
    length: "long",
    content: `My Dearest Husband,

There are days when life feels heavy. Days when the weight of responsibilities and challenges threatens to overwhelm me. On those days, it is your love that carries me through.

Your strength is not loud or showy. It is quiet and steady, like the foundation of a house that bears the weight of everything above it without complaint. You simply embody it, day after day.

I have watched you face challenges that would have broken lesser men. Each time, you have risen to the occasion with quiet determination.

But your strength is not just in facing adversity. It is also in the gentleness you show me. The way you hold me when I cry. The way you listen without trying to fix everything. It takes a strong man to be gentle.

Your love has carried me through some of the darkest moments of my life. When I have felt lost, your faith in me has been a guiding light. When I have doubted myself, your belief in me has restored my confidence.

I want you to know that I see your strength. I see the burdens you carry silently. And I want you to know that I am here to carry you too.

Thank you for carrying me. I hope I make you feel as carried as you make me feel.

With all my love,
[Your Name]`,
  },
  {
    id: "hus-3",
    title: "Thank You For Being My Partner In Everything",
    recipient: "husband",
    occasion: "appreciation",
    tone: "grateful",
    length: "long",
    content: `My Love,

I want to thank you for being my partner. Not just in marriage, but in everything. In the big decisions and the small choices. In the celebrations and the struggles.

Thank you for being my partner in decision-making. You never make important choices without consulting me. You value my opinion and treat my perspective with respect.

Thank you for being my partner in household responsibilities. You do not keep score. You simply step in wherever you are needed. You see it as our shared responsibility.

Thank you for being my partner in emotional support. You celebrate my joys as if they were your own. You comfort me in my sorrows with genuine empathy.

Thank you for being my partner in growth. You challenge me to be better, to reach higher. But you do it with love and encouragement, not criticism.

Thank you for being my partner in fun. For the spontaneous adventures, the lazy weekends, the shared laughter.

In you, I have found not just a husband, but a true partner. Someone who walks beside me. Someone who shares my vision for our life.

Thank you for being my partner. It is the greatest gift of my life.

Yours, in partnership and love,
[Your Name]`,
  },
  {
    id: "hus-4",
    title: "You Are My Safe Harbor",
    recipient: "husband",
    occasion: "just because",
    tone: "emotional",
    length: "long",
    content: `My Husband,

Life is like an ocean. Some days it is calm and serene. Other days it is rough and stormy. Through all of it, you have been my safe harbor.

When the storms of life rage around me, I know I can always find shelter in you. Your arms are my refuge, your presence my peace. Just being near you calms the chaos inside me.

I remember times when I have come home completely drained, carrying the weight of the world on my shoulders. And you have been there, waiting with open arms. Your embrace says everything. In your arms, the burdens feel lighter.

You are my safe harbor also in the sense that you accept me completely. I do not have to pretend with you. I can come to you with my fears, my failures, my frustrations. And you never judge me.

You have created a home where I feel completely safe. Not just physically safe, but emotionally safe. Safe to be vulnerable. Safe to be imperfect.

I want to be your safe harbor too. I want you to know that you can always come to me with your burdens. You do not have to be strong all the time.

We are each other's safe harbors. And together, we can weather any storm.

I love you more than all the oceans in the world.

Your safe haven,
[Your Name]`,
  },
  {
    id: "hus-5",
    title: "The Man I Admire Most",
    recipient: "husband",
    occasion: "appreciation",
    tone: "proud",
    length: "long",
    content: `My Love,

I need you to know that you are the man I admire most in this world. Not because you are perfect, but because of the way you handle your imperfections.

I admire your integrity. You have a strong moral compass that guides your decisions. You do what is right, even when it is difficult.

I admire your work ethic. You give your best to everything you do. Not for recognition, but because you take pride in doing things well.

I admire your humility. Despite your many accomplishments, you remain grounded. You treat everyone with respect.

I admire your kindness. The way you go out of your way to help others. The way you are generous with your time and resources.

I admire your sense of humor. You can make me laugh even on my darkest days. Your wit and playfulness bring joy to our home.

Most of all, I admire the way you love me. Wholeheartedly, consistently, without reservation.

You are the man I admire most. And I am so grateful that you are my husband.

With love and admiration,
[Your Name]`,
  },
  {
    id: "hus-6",
    title: "Our Love Story Is My Favorite",
    recipient: "husband",
    occasion: "anniversary",
    tone: "reflective",
    length: "long",
    content: `My Dearest Husband,

Every love story is beautiful, but ours is my favorite. It is filled with the moments, the memories, the experiences that have shaped us into the couple we are today.

I love the beginning of our story. The nervous excitement of getting to know each other. The thrill of discovering common interests and shared values.

I love the middle of our story. The challenges we faced and overcame together. The growth we experienced as individuals and as a couple. The deepening of our love as we moved from infatuation to lasting commitment.

I love where our story is now. The comfort and ease of knowing each other deeply. The security of a love that has stood the test of time.

And I am excited about the future chapters. The adventures we have yet to have. The memories we have yet to create.

What makes our love story my favorite is not the grand moments. It is the small, everyday moments that fill the pages. The quiet mornings. The shared meals. The comfortable silences.

Thank you for writing this story with me. I cannot wait to see what the next chapter brings.

Forever yours,
[Your Name]`,
  },
  {
    id: "hus-7",
    title: "You Are My Best Friend And My Greatest Love",
    recipient: "husband",
    occasion: "just because",
    tone: "romantic",
    length: "long",
    content: `My Husband,

Before you were my husband, you were my friend. And that foundation of friendship has made our marriage stronger, deeper, and more resilient.

You are my best friend. The person I want to tell everything to. You are the first person I turn to when something happens.

With you, I can be completely myself. I do not have to filter my thoughts or censor my opinions. I can be silly, serious, thoughtful, or outrageous. You accept all of me.

We have fun together. Even the most boring tasks become enjoyable when we do them together. Grocery shopping, running errands, doing chores — these become adventures when you are by my side.

We know each other deeply. I know your moods, your expressions, your unspoken thoughts. You know mine. We have developed a language of love that goes beyond words.

But beyond being my best friend, you are my greatest love. The passion, the intimacy, the deep emotional connection we share — these elevate our relationship beyond friendship into something extraordinary.

You are the perfect combination of best friend and lover. Someone I can laugh with, cry with, dream with, and grow old with.

I love you, my best friend, my greatest love.

Yours,
[Your Name]`,
  },
  {
    id: "hus-8",
    title: "The Way You Provide For Our Family",
    recipient: "husband",
    occasion: "appreciation",
    tone: "grateful",
    length: "long",
    content: `My Love,

I want to take a moment to acknowledge something that I do not say enough. I see the way you provide for our family. I see the sacrifices you make, the hours you work, the burdens you carry.

You provide for us financially. You work hard to ensure that we have everything we need. I know that this comes with pressure and stress.

But you provide for us in so many other ways too. You provide emotional support, a listening ear, a shoulder to lean on. You provide wisdom and guidance when we face difficult decisions.

You provide love. You fill our home with warmth and affection. You create an atmosphere of love that sustains us through everything.

You provide protection. You make us feel safe and secure. You stand guard over our family.

You provide vision. You think about our future, plan for our long-term well-being. You are not just living for today — you are building for our tomorrow.

Our family is blessed to have you as our provider and protector. And I am blessed to have you as my husband.

With all my love and gratitude,
[Your Name]`,
  },
  {
    id: "hus-9",
    title: "The Little Things You Do That Mean Everything",
    recipient: "husband",
    occasion: "gratitude",
    tone: "tender",
    length: "long",
    content: `My Dearest Husband,

I was thinking today about all the little things you do that you probably think go unnoticed. The small gestures, the quiet acts of love. I want you to know that I notice them. And they mean everything to me.

I notice the way you make the coffee in the morning, knowing exactly how I like it. You bring it to me while I am still half asleep.

I notice the way you listen to me ramble about my day, even when you are tired. You ask questions, you show interest.

I notice the way you reach for my hand when we are walking. That instinctive gesture makes me feel connected to you.

I notice the way you save the last bite of something you love for me. That small sacrifice speaks volumes.

I notice the way you check on me when I am quiet, sensing that something might be wrong.

I notice the way you fix things around the house without being asked. Your quiet competence is a gift.

These little things, multiplied by the thousands of days we have shared, add up to something immense. They are the bricks that build the foundation of our love.

Thank you for all the little things. They mean everything.

I love you,
[Your Name]`,
  },
  {
    id: "hus-10",
    title: "Growing Old With You Is My Greatest Joy",
    recipient: "husband",
    occasion: "reflection",
    tone: "romantic",
    length: "long",
    content: `My Love,

Growing old with you truly is my greatest joy.

I look at you now, and I see the traces of time on your face. The laugh lines around your eyes, the gray hairs that have started to appear. And I love every single one of them. They are evidence of a life lived, of experiences shared.

We are not the same people we were when we first met. We have been shaped by years of shared experience. The challenges we faced together have carved depth into our characters. The joys we shared have left their mark on our souls.

Growing old with you has taught me so much. It has taught me that beauty is not about youth, but about the light that shines from within. It has taught me that love is not about passion alone, but about the quiet commitment that endures through everything.

I look forward to continuing to grow old with you. To watching more gray hairs appear, more laugh lines form. To sitting on a porch somewhere, holding hands, remembering the life we built together.

There is no one else I would rather walk this journey with. You are my person, my partner, my love.

The best is yet to be.

Yours, through all the years,
[Your Name]`,
  },
];

// ──────────────────────────────────────────────────
// LONG LOVE LETTERS
// ──────────────────────────────────────────────────

const longLoveLetters: LoveLetter[] = [
  {
    id: "long-1",
    title: "A Letter To The One Who Holds My Heart",
    recipient: "partner",
    occasion: "deep love",
    tone: "deep",
    length: "long",
    content: `My Beloved,

I sit here trying to find the words to express what you mean to me, but language feels so inadequate. How do you capture the depth of an ocean in a cup? This is the challenge I face every time I try to tell you how much I love you.

You are the first thought in my morning and the last prayer on my lips at night. You are the thread that weaves through every part of my day, connecting each moment to the next with meaning.

I think about all the moments that have brought us here. The first awkward conversation that turned into hours of talking. The first time our eyes met and I felt a spark I could not explain. The first time you held my hand and the world seemed to stop.

But more than the firsts, I treasure the everyday moments. The quiet mornings when we do not need words. The shared meals where we talk about nothing and everything. The way you reach for me in your sleep. The way we can sit in comfortable silence and still feel connected.

You have taught me what unconditional love looks like. You have shown me that love is not about perfection — it is about choosing each other, every single day.

I promise to always be your partner, your lover, your best friend. I promise to hold your hand through the storms and dance with you in the rain.

You are the greatest love story I will ever know.

With every ounce of my love,
[Your Name]`,
  },
  {
    id: "long-2",
    title: "The Journey Of Us — A Love Story In Progress",
    recipient: "partner",
    occasion: "anniversary",
    tone: "reflective",
    length: "long",
    content: `My Dearest Love,

As I look back on our journey together, I am overwhelmed with gratitude. What started as two strangers crossing paths has become the most beautiful love story I could have ever imagined.

I remember the beginning so vividly. The nervous excitement, the butterflies, the feeling of discovering someone who seemed to understand me in ways no one else ever had.

We have come so far since those early days. We have laughed together until we cried. We have cried together until we laughed. We have faced challenges that tested us, and we emerged stronger each time.

What I love most about our journey is how we have grown together. We have learned each other's quirks and embrace them. We have discovered each other's dreams and support them. We have built a language of love that only we understand.

You have taught me that love is patient, that it is kind, that it does not keep score. You have taught me that love means saying I am sorry and meaning it.

I look at where we are now, and I am filled with hope for our future. The road ahead may have twists and turns, but I know that as long as I am walking it with you, everything will be okay.

Our love story is still being written, and I cannot wait to see what the next chapter brings.

I love you more with every passing day.

Forever,
[Your Name]`,
  },
  {
    id: "long-3",
    title: "When I Think Of You",
    recipient: "partner",
    occasion: "just because",
    tone: "romantic",
    length: "long",
    content: `My Love,

When I think of you, I think of warmth. Not just the warmth of your embrace, but the warmth that spreads through my chest when I hear your voice. The warmth that comes from knowing that somewhere in this world, there is someone who loves me completely.

When I think of you, I think of home. The feeling of being completely accepted for who I am. The feeling of being seen, heard, and understood. The feeling of belonging to someone and having them belong to me.

When I think of you, I think of courage. The courage to be vulnerable, to open my heart, to risk everything for love. You make me want to be braver, stronger, better.

When I think of you, I think of beauty. The beauty of your face, yes, but more than that — the beauty of your heart. The kindness you extend to others, the compassion you show.

When I think of you, I think of forever. Not as a distant concept, but as something I want to start right now. I want to build a life with you, create memories with you, grow old with you.

When I think of you, I think of love. True, deep, unconditional love. The kind of love that poets write about.

And I realize — I have found it. In you. With you. Because of you.

Thank you for being everything I never knew I needed.

Yours, completely and forever,
[Your Name]`,
  },
  {
    id: "long-4",
    title: "To My Future Husband",
    recipient: "fiancé",
    occasion: "engagement",
    tone: "emotional",
    length: "long",
    content: `My Future Husband,

I have been dreaming of you my whole life, even before I knew your name. I dreamed of someone who would love me fully, challenge me gently, and stand beside me through everything. And then I found you.

The moment I knew you were the one was quiet. It was the way you held my hand during a difficult conversation. The way you made me laugh on a day when I could not stop crying.

I cannot wait to become your wife. I cannot wait to share a last name with you, to build a home with you, to create a family with you. I cannot wait for the ordinary days — the grocery runs, the lazy Sundays, the morning coffee rituals.

I promise to be your partner in every sense of the word. I promise to support your dreams, to listen to your fears, to celebrate your victories.

I promise to love you through every season of life. Through abundance and scarcity, through health and sickness, through joy and sorrow.

You are the answer to my prayers, the fulfillment of my dreams, the beginning of my forever.

With all the love in my heart,
[Your Name]`,
  },
  {
    id: "long-5",
    title: "Everything I Want To Say But Struggle To Express",
    recipient: "partner",
    occasion: "deep love",
    tone: "vulnerable",
    length: "long",
    content: `My Love,

I have never been good with words. Not the important ones, anyway. I can talk about trivial things with ease, but when it comes to expressing the depths of what I feel for you, I find myself stumbling.

You are the most important person in my life. You are the center around which my world orbits. Every decision I make, every goal I pursue, every dream I nurture is influenced by you.

I am a better person because of you. Before you, I was more selfish, more closed off, more afraid. You have taught me to open my heart, to trust, to give without expecting anything in return.

I am grateful for you in ways I cannot fully express. For your patience when I am difficult. For your understanding when I am confusing. For your love when I feel unlovable.

I want to build a future with you. I want to be there for you through everything. I want to hold your hand as we face whatever life brings.

I love you. Those three words carry the weight of everything I feel but cannot fully express.

With everything I am,
[Your Name]`,
  },
  {
    id: "long-6",
    title: "The Depths Of My Love For You",
    recipient: "partner",
    occasion: "deep love",
    tone: "deep",
    length: "long",
    content: `My Beloved,

I have been attempting to measure the depth of my love for you, and I have come to the conclusion that it is immeasurable. It simply is, vast and deep and ever-present.

My love for you is patient. It does not rush or demand. It gives you the time you need to grow, to process, to become.

My love for you is kind. It speaks to you with gentleness, even when frustrated. It looks for ways to lift you up, to encourage you.

My love for you is not jealous. It celebrates your relationships with friends and family. It trusts you completely.

My love for you is not proud. It admits when it is wrong. It apologizes sincerely and seeks to make amends.

My love for you does not dishonor you. It speaks well of you to others. It protects your reputation.

My love for you is not self-seeking. It puts your needs alongside my own. It finds joy in your joy.

My love for you is not easily angered. It gives you the benefit of the doubt. It chooses understanding over accusation.

My love for you keeps no record of wrongs. It forgives and releases. It believes that every day is a fresh start.

This is the love I have for you. It is not perfect, but it is sincere. It is the best of me, given freely to you.

Forever yours,
[Your Name]`,
  },
  {
    id: "long-7",
    title: "Reflections On A Love That Transforms",
    recipient: "partner",
    occasion: "reflection",
    tone: "philosophical",
    length: "long",
    content: `My Love,

I have been reflecting lately on how love transforms us. Not the superficial version we see in movies. But real love. The kind that gets into your bones and changes the very structure of who you are.

Before you, I thought I knew who I was. I was self-contained, complete, independent. Or so I believed.

Then you came along, and my carefully constructed sense of self began to shift. The boundaries I had maintained began to blur. The independence I prided myself on began to feel less like strength and more like isolation.

When I finally opened the door to you, everything changed.

Love has transformed my understanding of myself. The walls I built have become windows. The independence I guarded has become interdependence.

Love has transformed my understanding of the world. I see beauty more readily, hope more easily. The world that seemed gray is now vibrant with meaning.

Love has transformed my understanding of the future. Before you, I lived in the present. Now, my future stretches out before me like an open landscape.

This transformation is ongoing. Every day, loving you changes me in small ways that accumulate into significant shifts.

Thank you for loving me in a way that transforms rather than confines.

With wonder and gratitude,
[Your Name]`,
  },
  {
    id: "long-8",
    title: "A Lifetime Of Moments With You",
    recipient: "partner",
    occasion: "anniversary",
    tone: "nostalgic",
    length: "long",
    content: `My Dearest,

If I could, I would collect all the moments we have shared and weave them into a tapestry. Each thread would be a memory, each color an emotion.

I would include the golden threads of our happiest moments. The day we first said I love you. The celebrations, the achievements, the triumphs.

I would include the silver threads of our quiet contentment. The lazy Sunday mornings. The comfortable silences. The evenings spent reading side by side.

I would include the deep blue threads of our sorrowful moments. The losses we have mourned together. The difficult conversations. These threads give depth to the tapestry.

I would include the vibrant threads of our adventures. The trips we have taken. The spontaneous decisions that led to unforgettable experiences.

I would include the soft pink threads of our tender moments. The gentle touches, the whispered endearments, the quiet acts of love.

When the tapestry is complete, it will tell the story of us. Not a perfect story, but a real one.

The tapestry is still being woven. New threads are added every day.

I love you, more with every thread.

Yours,
[Your Name]`,
  },
  {
    id: "long-9",
    title: "To The One Who Knows Me Completely",
    recipient: "partner",
    occasion: "just because",
    tone: "vulnerable",
    length: "long",
    content: `My Love,

There is something both terrifying and liberating about being known completely. Terrifying because it means all my flaws are visible. Liberating because I do not have to hide anymore.

You know me in ways that no one else does. You have seen me at my worst and have not turned away.

You know my fears. The ones I pretend do not exist. And instead of using that knowledge against me, you use it to protect me.

You know my weaknesses. My blind spots. But you do not weaponize them. You gently point them out when I am ready to hear.

You know my dreams. The ones I speak aloud and the ones I barely admit to myself. You take my dreams seriously.

You know my heart. The deepest desires, the unspoken needs. You seem to understand me better than I understand myself.

Being known by you is the greatest gift of my life. Because your knowing is not judgmental. Your knowing is loving.

Thank you for knowing me and loving me anyway.

I love you,
[Your Name]`,
  },
  {
    id: "long-10",
    title: "The Promise Of Forever, Renewed Each Day",
    recipient: "partner",
    occasion: "commitment",
    tone: "deep",
    length: "long",
    content: `My Beloved,

Forever is a word we use easily, but its weight is immense. When I say I love you forever, I am committing to a future I cannot predict. And I make that promise willingly, joyfully, completely.

But I have learned that forever is not a single promise made once. It is a promise that must be renewed each day.

Today, I renew my promise to you.

I promise to love you. Not the easy, fair-weather love. But the deep, steadfast love that remains constant through all of life's seasons.

I promise to honor you. To treat you with respect and dignity. To protect the sacred trust between us.

I promise to support you. To be your biggest cheerleader. To stand beside you as you pursue your purpose.

I promise to grow with you. To not become stagnant or complacent. To keep becoming better together.

I promise to be faithful. To guard our relationship against any threat.

I promise to choose you. Every day, in every situation. To choose us, even when it is hard.

This is my promise to you, renewed today and every day.

With all my heart,
[Your Name]`,
  },
];

// ──────────────────────────────────────────────────
// SHORT LOVE LETTERS
// ──────────────────────────────────────────────────

const shortLoveLetters: LoveLetter[] = [
  {
    id: "short-1",
    title: "Just Because You Crossed My Mind",
    recipient: "partner",
    occasion: "just because",
    tone: "sweet",
    length: "short",
    content: `My Love,

You crossed my mind today, as you do every day. But this time, I paused and let myself really think about you. About the way you make me feel. About how much you mean to me.

And I realized I had to tell you. Right now, in this moment.

You are the best part of my day, every day. The highlight of my existence. The reason I smile for no apparent reason.

I love you. Simply, completely, always.

Just wanted you to know.

Yours,
[Your Name]`,
  },
  {
    id: "short-2",
    title: "Three Words That Say Everything",
    recipient: "partner",
    occasion: "just because",
    tone: "romantic",
    length: "short",
    content: `My Dearest,

Three words. I love you. They are simple, ordinary words that people say every day. But when I say them to you, they carry the weight of everything I feel.

I love you means I choose you. Every day, in every way.

I love you means I see you. The real you, and I adore what I see.

I love you means I am grateful for you. More than words can express.

I love you means you are my person. My partner, my heart, my home.

Three words. But they hold my whole heart.

I love you.

Always,
[Your Name]`,
  },
  {
    id: "short-3",
    title: "A Quick Note To Make You Smile",
    recipient: "partner",
    occasion: "just because",
    tone: "playful",
    length: "short",
    content: `Hey You,

I just wanted to send a quick note to make you smile. Consider it a little delivery of happiness, straight from my heart to yours.

I was thinking about the last time we laughed together, really laughed, and it made me smile so big.

You are amazing. You are wonderful. You are loved.

Now go have a fantastic day. You deserve it.

Smile delivered. Mission accomplished.

Love you,
[Your Name]`,
  },
  {
    id: "short-4",
    title: "In Case I Haven't Told You Lately",
    recipient: "partner",
    occasion: "appreciation",
    tone: "grateful",
    length: "short",
    content: `My Love,

In case I have not told you lately, let me remind you of a few things.

You are beautiful. Inside and out. Your heart is one of the kindest I know.

You are strong. Braver than you give yourself credit for.

You are enough. Exactly as you are. You do not need to be anything other than yourself.

And I love you. More today than yesterday, but not as much as tomorrow.

Just in case you needed to hear it.

Yours,
[Your Name]`,
  },
  {
    id: "short-5",
    title: "Thinking Of You, As Always",
    recipient: "partner",
    occasion: "just because",
    tone: "tender",
    length: "short",
    content: `My Darling,

I was sitting here, going about my day, when a thought of you drifted into my mind. And just like that, everything else faded away.

I thought about your smile. The way it lights up your whole face.

I thought about your voice. The sound that calms me and excites me all at once.

I thought about your love. The gift you give me every day.

Thinking of you is my favorite thing to do. And I do it always.

I love you,
[Your Name]`,
  },
  {
    id: "short-6",
    title: "You Make Everything Better",
    recipient: "partner",
    occasion: "just because",
    tone: "sweet",
    length: "short",
    content: `My Love,

You make everything better.

Bad days become bearable. Good days become great. Great days become unforgettable.

You have a way of improving every situation just by being in it.

Thank you for making my life better in every way.

I love you more than you know.

Yours always,
[Your Name]`,
  },
  {
    id: "short-7",
    title: "You Are My Favorite",
    recipient: "partner",
    occasion: "just because",
    tone: "playful",
    length: "short",
    content: `My Favorite Person,

Out of all the people in the world, you are my favorite.

You are my favorite person to talk to. My favorite person to be quiet with. My favorite person to laugh with.

You are simply my favorite. And I wanted you to know that.

Love you,
[Your Name]`,
  },
  {
    id: "short-8",
    title: "A Reminder Of My Love",
    recipient: "partner",
    occasion: "just because",
    tone: "romantic",
    length: "short",
    content: `My Love,

This is just a reminder. In case you forgot. In case the busyness of life has made you doubt.

I love you.

Not casually. Not conveniently. But deeply, genuinely, completely.

I love you on your good days and your bad days. My love for you is not conditional. It is simply there, constant and unwavering.

Remember that. Hold onto it.

I love you.

Always,
[Your Name]`,
  },
  {
    id: "short-9",
    title: "Grateful For You Today",
    recipient: "partner",
    occasion: "gratitude",
    tone: "grateful",
    length: "short",
    content: `My Love,

Today, I am grateful for you. Simple as that.

I am grateful for your existence. For the fact that you are in this world.

I am grateful for your love. For the way it fills my life with meaning.

I am grateful for our connection. For the bond we share.

Gratitude fills my heart when I think of you.

Thank you for being you.

I love you,
[Your Name]`,
  },
  {
    id: "short-10",
    title: "Ending My Day With Thoughts Of You",
    recipient: "partner",
    occasion: "good night",
    tone: "tender",
    length: "short",
    content: `My Love,

As the day comes to an end, my thoughts turn to you. They always do.

I think about the moments we shared today. The conversations, the laughter.

And I end my day with a heart full of gratitude. Grateful for you, for us, for this beautiful life.

Sleep well, my love. Dream sweet dreams.

I love you. Good night.

Yours,
[Your Name]`,
  },
];

// ──────────────────────────────────────────────────
// ROMANTIC LOVE LETTERS
// ──────────────────────────────────────────────────

const romanticLetters: LoveLetter[] = [
  {
    id: "rom-1",
    title: "You Are The Poetry My Heart Speaks",
    recipient: "partner",
    occasion: "romantic",
    tone: "romantic",
    length: "long",
    content: `My Dearest Love,

Have you ever looked at a sunset so beautiful that it took your breath away? That is what you are to me — a breathtaking, soul-stirring masterpiece.

Every time I look at you, I see beauty that goes beyond what my eyes can perceive. I see the kindness in your heart, the strength in your spirit, the light in your soul.

There are moments when I catch myself staring at you, completely lost in wonder. You will be doing something ordinary — reading a book, cooking dinner — and I will be captivated by the simple beauty of your presence.

You make my world magical. With you, even the most ordinary moments become enchanted. A simple walk becomes an adventure. A quiet evening becomes a cherished memory.

I love the way your mind works. The way you think about things from angles I would never consider. Your intellect is one of the most attractive things about you.

I love the way you love. Fully, without reservation. You give your heart completely to the people and things that matter to you.

You are my heart's desire, my soul's companion, my life's greatest blessing.

I love you with a passion that grows stronger every day.

Yours eternally,
[Your Name]`,
  },
  {
    id: "rom-2",
    title: "Every Beat Of My Heart Belongs To You",
    recipient: "partner",
    occasion: "valentine's day",
    tone: "passionate",
    length: "long",
    content: `My Love,

If I could give you one thing, I would give you the ability to see yourself through my eyes. Then you would understand how truly magnificent you are.

You would see the way your smile lights up a room. The way your laugh is contagious.

You would see how strong you are. The resilience you carry within you.

You would see how beautiful you are. Not just on the outside, but the beauty of your heart.

You would see how worthy you are. Of love, of happiness, of every good thing.

I fall in love with you over and over again. In the big moments and the small ones.

You are my greatest love, my sweetest dream, my most beautiful reality.

Forever and always,
[Your Name]`,
  },
  {
    id: "rom-3",
    title: "I Never Knew Love Like This",
    recipient: "partner",
    occasion: "just because",
    tone: "romantic",
    length: "long",
    content: `My Love,

Before you, I thought I understood love. But you have shown me a love so deep, so real, so transformative that it feels like I am experiencing it for the first time.

You have shown me that love is not just a feeling. It is an action, a choice, a commitment that is renewed daily.

You have shown me that love is patient. It does not demand instant results. It gives space for growth.

You have shown me that love is kind. Not just in grand gestures, but in the small, everyday acts of kindness.

You have shown me that love is not possessive. It gives freedom and trusts freely.

You make loving you the easiest and most natural thing in the world. You make me want to be a better person.

I love you. Simply, completely, unconditionally.

Yours,
[Your Name]`,
  },
  {
    id: "rom-4",
    title: "You Are The Dream I Never Want To Wake From",
    recipient: "partner",
    occasion: "romantic",
    tone: "romantic",
    length: "long",
    content: `My Darling,

They say that when you fall in love, the world looks different. I never truly understood that until I met you. Since you came into my life, everything has changed.

You have opened my eyes to a world where love is patient and kind, where two people can be completely vulnerable and feel safe.

I love the way you challenge me to grow. You see my potential and gently push me toward it.

I love the way you support my dreams. You take my goals seriously and celebrate every step forward.

I love the way you comfort me in my failures. You sit with me in the pain and remind me that failure is not final.

The way you love me has changed me at the deepest level. I am more confident, more secure, more alive because of your love.

You are the best thing that has ever happened to me.

I love you beyond measure.

Always,
[Your Name]`,
  },
  {
    id: "rom-5",
    title: "A Love Letter To My Soulmate",
    recipient: "partner",
    occasion: "soulmate",
    tone: "deep",
    length: "long",
    content: `My Soulmate,

I used to wonder if soulmates really existed. Then I met you, and I understood.

You are my soulmate — not because we are perfect, but because we are perfect for each other. Where I am weak, you are strong. Where you struggle, I excel.

I believe our souls recognized each other long before our minds did. There was a familiarity, a comfort, a sense of coming home that I felt with you from the very beginning.

You understand me in ways I do not even understand myself. You know what I am thinking before I say it. You finish my sentences, complete my thoughts.

Our connection goes beyond the physical, beyond the emotional, into something spiritual. When we are together, I feel a sense of rightness, of being exactly where I am supposed to be.

Being with you feels like coming home to a place I never knew existed but somehow always knew I belonged.

You are my soulmate, my other half, my forever love.

With all my soul,
[Your Name]`,
  },
  {
    id: "rom-6",
    title: "The Way You Look At Me",
    recipient: "partner",
    occasion: "romantic",
    tone: "passionate",
    length: "long",
    content: `My Love,

I have been thinking about the way you look at me. There is something in your eyes when they meet mine that I cannot quite describe.

When you look at me across a crowded room, I feel like the only person in the world.

When you look at me first thing in the morning, with sleep still in your eyes, I see love in its purest form.

When you look at me with desire, I feel wanted in a way that goes beyond the physical.

When you look at me with concern, I feel cared for.

The way you look at me has become one of my favorite things about our relationship.

I love the way you look at me. But more than that, I love what I see reflected in your eyes — a better version of myself.

Yours, under your loving gaze,
[Your Name]`,
  },
  {
    id: "rom-7",
    title: "You Set My Heart On Fire",
    recipient: "partner",
    occasion: "romantic",
    tone: "passionate",
    length: "long",
    content: `My Dearest,

There is a fire that burns within me when I think of you. It is not a gentle flame. It is a blazing inferno that consumes me entirely.

I remember the first time I realized the depth of my passion for you. We were dancing in the kitchen, a silly spontaneous dance to a song on the radio. You were laughing, carefree and beautiful, and in that moment, I was overwhelmed with desire.

The fire you have ignited in me is not just physical. It is a fire of the soul, a deep longing to be connected with you on every level.

Your touch sets me ablaze. Your kiss ignites a fire that spreads through me.

But it is not just your physical presence that affects me. Your words, your thoughts, your very essence stirs something deep within me.

You have awakened parts of me that were dormant. You have set my heart on fire, and that fire burns brighter every day.

I love you with a passion that words cannot contain.

Yours, burning with love,
[Your Name]`,
  },
  {
    id: "rom-8",
    title: "You Are The Answer To Every Question",
    recipient: "partner",
    occasion: "romantic",
    tone: "romantic",
    length: "long",
    content: `My Love,

Life is full of questions. But through all the questioning, one thing has become clear: you are the answer.

When I ask myself what I am searching for, the answer is you.

When I wonder what love really means, the answer is you. You have shown me that love is patient and kind.

When I question what happiness looks like, I see your face.

When I ask myself what I am grateful for, the list always begins with you.

When I wonder about my future, I see you in it. Every dream I nurture features you by my side.

You are the answer to every question my heart has ever asked.

I love you, my answer, my heart, my home.

Yours always,
[Your Name]`,
  },
  {
    id: "rom-9",
    title: "Falling In Love With You All Over Again",
    recipient: "partner",
    occasion: "just because",
    tone: "romantic",
    length: "long",
    content: `My Darling,

One of the most beautiful things about our relationship is that I get to fall in love with you over and over again.

I fall in love with you when I see you being kind to someone.

I fall in love with you when you share something you are passionate about.

I fall in love with you when you are vulnerable with me.

I fall in love with you when you laugh.

I fall in love with you in quiet moments when we are just being together.

Falling in love with you repeatedly is one of the greatest joys of my life. It keeps our relationship fresh and exciting.

I look forward to falling in love with you tomorrow, and the next day, and every day after that.

With endless love,
[Your Name]`,
  },
  {
    id: "rom-10",
    title: "You Are My Greatest Romance",
    recipient: "partner",
    occasion: "romantic",
    tone: "romantic",
    length: "long",
    content: `My Love,

They say that romance is about grand gestures. But I have come to understand that true romance is something far simpler.

True romance is waking up next to you and seeing your face.

True romance is making you coffee the way you like it.

True romance is the way we communicate without words.

True romance is choosing you every day.

True romance is growing together.

True romance is forgiveness.

You are my greatest romance. Not because of the grand gestures, but because of the everyday love, the consistent commitment, the deep connection.

I will spend the rest of my life romancing you.

You are my greatest romance, and I am so grateful to be yours.

Forever and always,
[Your Name]`,
  },
];

// ──────────────────────────────────────────────────
// DEEP LOVE LETTERS
// ──────────────────────────────────────────────────

const deepLoveLetters: LoveLetter[] = [
  {
    id: "deep-1",
    title: "The Uncharted Territories Of My Heart",
    recipient: "partner",
    occasion: "deep love",
    tone: "philosophical",
    length: "long",
    content: `My Love,

There are territories of my heart that I have never shown anyone. Hidden chambers where my deepest fears reside, secret gardens where my wildest dreams bloom. Before you, these places remained unexplored.

You have ventured into these uncharted territories with gentle courage. You have been patient, waiting for me to open doors when I was ready.

In the chamber of my fears, you have sat with me. You have not tried to minimize my anxieties. You have simply been present.

In the garden of my dreams, you have walked with me. You have never dismissed my aspirations. Instead, you have helped me find ways to make them real.

In the quiet corner of my true self, you have sat in comfortable silence. You have accepted me as I am — flawed, complicated, wonderfully human.

You know me in ways I barely know myself. You have helped me discover strengths I did not know I had.

There are still uncharted territories in my heart. But I am not afraid of them anymore. Because I know that when I am ready, you will be there.

Thank you for being my explorer.

Yours, in discovery and love,
[Your Name]`,
  },
  {
    id: "deep-2",
    title: "The Philosophy Of Our Love",
    recipient: "partner",
    occasion: "deep love",
    tone: "philosophical",
    length: "long",
    content: `My Beloved,

I have been thinking about the philosophy of our love. Because our love, to me, is one of the fundamental truths of existence.

What is love, really? It cannot be fully defined, only experienced. And in experiencing love with you, I have come to understand some of its essential truths.

Love is the recognition of another soul. When I love you, I am recognizing your soul, honoring your existence.

Love is the willingness to be changed. True love does not remain static. It transforms us.

Love is the courage to be vulnerable. It is opening ourselves to the possibility of hurt, trusting that the connection is worth the risk.

Love is the commitment to growth. It is the dedication to becoming better together.

Love is the balance of freedom and connection. It is holding each other close while allowing each other space to be individuals.

Love is the choice to see the best. It is looking at each other through eyes of grace.

These are the truths that our love has taught me. They are not abstract concepts but lived realities.

With love and wonder,
[Your Name]`,
  },
  {
    id: "deep-3",
    title: "The Spaces Between Words",
    recipient: "partner",
    occasion: "deep love",
    tone: "reflective",
    length: "long",
    content: `My Love,

There is a world of meaning in the spaces between words. In the moments of silence, the quiet that settles between us when words are no longer necessary.

I have learned to listen to your silence. To distinguish the comfortable silence of contentment from the heavy silence of worry.

In the spaces between words, I have found our deepest connection. When we sit together watching a sunset, no words needed. When we hold each other in the dark, communicating through touch.

There is a vulnerability in silence that words can protect us from. In silence, we are exposed. It takes trust to be silent with someone.

I love the silences we share. The quiet of a morning when neither of us is ready to speak. The peaceful stillness of falling asleep together.

Thank you for teaching me to listen to the spaces between words.

Yours, in silence and in sound,
[Your Name]`,
  },
  {
    id: "deep-4",
    title: "The Architecture Of Our Love",
    recipient: "partner",
    occasion: "deep love",
    tone: "reflective",
    length: "long",
    content: `My Love,

I have been thinking about the architecture of our love. The way it is structured, the foundation it is built on.

The foundation of our love is trust. Without it, nothing else can stand. We have built our relationship on bedrock trust.

The pillars of our love are respect, communication, and commitment. These hold us up.

The walls of our love are the boundaries we have established. Healthy boundaries that protect our individual identities while keeping us connected.

The windows of our love are vulnerability and transparency. We let each other see inside.

The roof of our love is our shared vision. The dreams we have for our future.

The decor of our love is the unique touches that make our relationship ours. The inside jokes, the special traditions.

Our love is not a simple structure. It is complex, carefully designed, built with intention. And like any good building, it requires maintenance.

Thank you for being my co-architect.

Yours, in design and devotion,
[Your Name]`,
  },
  {
    id: "deep-5",
    title: "The Tapestry Of Us",
    recipient: "partner",
    occasion: "reflection",
    tone: "nostalgic",
    length: "long",
    content: `My Beloved,

I have been reflecting on the tapestry of us. The intricate weave of our lives, the threads that have intertwined to create something unique and beautiful.

There are threads of joy, bright and golden. The days of celebration, the moments of pure happiness.

There are threads of challenge, darker and more subtle. The difficult times we have faced, the growth that came through pain.

There are threads of ordinary days, steady and consistent. The routines, the habits, the everyday moments.

There are threads of growth, constantly evolving. The ways we have become better versions of ourselves.

There are threads of love, deep and vibrant, that weave through everything else.

Every day, we add new threads to our tapestry. Each one contributes to the overall design.

I look at our tapestry and I am in awe. It is not perfect, but it is beautiful because it is ours.

With love, in every thread,
[Your Name]`,
  },
  {
    id: "deep-6",
    title: "The Paradox Of Love",
    recipient: "partner",
    occasion: "deep love",
    tone: "philosophical",
    length: "long",
    content: `My Love,

Love is full of paradoxes, and I have come to appreciate them through loving you.

Love makes me both strong and vulnerable. Loving you has given me strength I did not know I had. But it has also made me vulnerable.

Love makes me both independent and intertwined. I am still my own person, but I am also part of us.

Love requires both giving and receiving. I have learned to give freely, but also to receive.

Love is both a choice and a feeling. It is the feeling that overwhelms me, but also the choice I make every day.

Love is both ordinary and extraordinary. Found in mundane moments, yet also a miracle.

Love is both comfortable and exciting. I love the comfort of knowing you, but also the excitement of still discovering you.

These paradoxes are not confusing. They simply reflect the complexity of true love.

Thank you for embracing the paradoxes of love with me.

Yours, in paradox and in peace,
[Your Name]`,
  },
  {
    id: "deep-7",
    title: "The Alchemy Of Love",
    recipient: "partner",
    occasion: "deep love",
    tone: "philosophical",
    length: "long",
    content: `My Love,

Alchemy is the ancient art of transformation. In many ways, love is a form of alchemy. It takes the raw materials of who we are and transforms them into something more precious.

Your love has been an alchemical force in my life. It has taken my rough edges and smoothed them. It has taken my fears and transmuted them into courage.

The alchemy of your love has transformed my understanding of myself. Before you, I saw myself through a lens of limitation. Your love has given me a new perspective.

The alchemy of your love has transformed my relationship with the world. I see beauty more readily, hope more easily.

The alchemy of your love has transformed my capacity to love. Loving you has opened channels in my heart that I did not know were there.

This transformation is ongoing. Every day, your love continues to work its alchemy on me.

I hope that my love has been alchemical for you too.

Yours, transformed and transforming,
[Your Name]`,
  },
  {
    id: "deep-8",
    title: "The Sacred Ordinary",
    recipient: "partner",
    occasion: "reflection",
    tone: "reflective",
    length: "long",
    content: `My Love,

I have come to believe that the most sacred moments are not the grand ones, but the ordinary ones. The everyday moments that we might overlook.

Our morning coffee together is sacred. Those quiet minutes before the world demands our attention.

Our shared meals are sacred. The act of nourishing ourselves together.

Our evenings on the couch are sacred. Wrapped in a blanket, just being together.

Our arguments are sacred, in their own way. Because they show that we care enough to work through difficult things.

Our goodnight rituals are sacred. The kiss, the I love you, the settling into sleep.

I used to think that sacred meant extraordinary. But you have taught me that the sacred is found in the ordinary.

Thank you for sanctifying the ordinary.

With love, in the sacred ordinary,
[Your Name]`,
  },
  {
    id: "deep-9",
    title: "The Geography Of You",
    recipient: "partner",
    occasion: "deep love",
    tone: "romantic",
    length: "long",
    content: `My Love,

I have been exploring the geography of you, and it is a landscape of infinite beauty and complexity. Every day, I discover new territories.

Your mind is a mountain range, with peaks of brilliance and valleys of contemplation.

Your heart is a vast ocean, with depths I have only begun to fathom.

Your spirit is a sky, expansive and ever-changing.

Your soul is the territory that I find most sacred. Being in the presence of your soul is like standing on holy ground.

I have mapped some of your geography, but much remains unexplored. And I look forward to exploring it with you.

You are a world, and I am your devoted explorer.

Yours, in exploration and awe,
[Your Name]`,
  },
  {
    id: "deep-10",
    title: "The Eternal Return",
    recipient: "partner",
    occasion: "deep love",
    tone: "philosophical",
    length: "long",
    content: `My Beloved,

There is a concept in philosophy called the eternal return — the idea that we live our lives over and over again for eternity.

If I had to live my life over and over again for eternity, I would choose you every time. In every iteration, in every version of reality, I would find my way to you.

I would choose the moment we met. I would choose falling in love with you. I would choose every moment of our journey.

I would choose the difficult conversations, because they taught us to communicate. I would choose the challenges, because they made us stronger.

I would choose the laughter and the joy. The quiet evenings and the adventurous days.

If eternal return is real, then I will love you forever, not just in this life but in every iteration of it.

With you, I would live this life a thousand times over.

Yours, in every timeline,
[Your Name]`,
  },
];

// ──────────────────────────────────────────────────
// GOOD MORNING LOVE LETTERS
// ──────────────────────────────────────────────────

const goodMorningLetters: LoveLetter[] = [
  {
    id: "gm-1",
    title: "Good Morning, My Love",
    recipient: "partner",
    occasion: "good morning",
    tone: "romantic",
    length: "medium",
    content: `Good Morning, My Love,

Before the world demands your attention, I wanted to be the first voice in your heart today.

I wanted to remind you that you are loved. Deeply, completely, without condition.

I wanted to remind you that you are capable of incredible things. Today is a new day, full of possibilities.

I hope today brings you joy, success, and moments that make you smile.

You are the first thought in my mind every morning.

Have a beautiful day, my love. I am thinking of you.

Yours,
[Your Name]`,
  },
  {
    id: "gm-2",
    title: "Wake Up, Beautiful",
    recipient: "girlfriend",
    occasion: "good morning",
    tone: "playful",
    length: "medium",
    content: `Good Morning, Beautiful,

Another day has started, and my first thought is of you. I am picturing you asleep, looking adorable.

I hope you slept well. I wish I could bring you coffee in bed and watch you slowly wake up.

Remember that you are amazing. You are strong, capable, and wonderful. You have everything it takes to make today incredible.

Can not wait to see you later. Until then, know that you are in my heart.

Love you,
[Your Name]`,
  },
  {
    id: "gm-3",
    title: "Rise And Shine, My Love",
    recipient: "boyfriend",
    occasion: "good morning",
    tone: "sweet",
    length: "medium",
    content: `Good Morning, My Handsome Man,

I hope you slept well and woke up feeling refreshed.

I just wanted to remind you that I am so proud of you. Proud of the man you are, proud of everything you have accomplished.

Go out there and conquer the world today. I will be here, cheering you on.

Have an amazing day, my love.

All my love,
[Your Name]`,
  },
  {
    id: "gm-4",
    title: "Start Your Day With Love",
    recipient: "partner",
    occasion: "good morning",
    tone: "romantic",
    length: "medium",
    content: `Good Morning, My Darling,

I wanted to send a little piece of my heart to start your day.

Remember that no matter what challenges come your way, you have someone who believes in you completely.

Take a deep breath. Embrace the day ahead. You are capable of amazing things.

Carry my love with you wherever you go today.

I love you. Have a wonderful day.

Yours,
[Your Name]`,
  },
  {
    id: "gm-5",
    title: "Good Morning To The Love Of My Life",
    recipient: "partner",
    occasion: "good morning",
    tone: "romantic",
    length: "medium",
    content: `Good Morning, Love Of My Life,

Every morning I wake up grateful that you exist.

I do not take you for granted. I know how rare it is to find a connection like ours.

Today is going to be a great day. And even if it is not perfect, knowing that you are in my life makes everything better.

I love you more than words can say. Have a wonderful day.

Yours always,
[Your Name]`,
  },
  {
    id: "gm-6",
    title: "Before You Start Your Day",
    recipient: "partner",
    occasion: "good morning",
    tone: "sweet",
    length: "medium",
    content: `Good Morning, My Love,

Before you start your day, I wanted to plant a few thoughts in your mind.

You are loved. You are strong. You are enough. You are capable.

Now go out there and make today amazing. I will be thinking of you.

I love you,
[Your Name]`,
  },
  {
    id: "gm-7",
    title: "A New Day, A New Reason To Love You",
    recipient: "partner",
    occasion: "good morning",
    tone: "tender",
    length: "medium",
    content: `Good Morning, My Dearest,

A new day has dawned, and with it comes a new reason to love you.

Today, I love the anticipation of seeing you again.

Today, I love the hope of what we will share.

Today, I love the simple fact that you exist.

Each new day brings new reasons to love you.

Have a beautiful day, my love.

Yours,
[Your Name]`,
  },
  {
    id: "gm-8",
    title: "Sending You Sunshine And Smiles",
    recipient: "partner",
    occasion: "good morning",
    tone: "playful",
    length: "medium",
    content: `Good Morning, Sunshine!

I am sending you a delivery of warmth and happiness to start your day.

I hope the coffee is perfect, the traffic is light, and everything goes your way.

But even if things do not go perfectly, embrace whatever comes with an open heart.

I am smiling right now, just thinking about you.

Love you more than you know,
[Your Name]`,
  },
  {
    id: "gm-9",
    title: "The First Thought Of My Day",
    recipient: "partner",
    occasion: "good morning",
    tone: "tender",
    length: "medium",
    content: `Good Morning, My Love,

Before my feet touch the floor, before my eyes fully open, there is a moment of pure awareness. And in that moment, my first thought is of you.

You are the first thing on my mind every morning.

I think about how lucky I am. Lucky to have found you, to love you, to be loved by you.

You are the first thought of my day, and the last thought of my night.

I love you,
[Your Name]`,
  },
  {
    id: "gm-10",
    title: "Today, I Choose You Again",
    recipient: "partner",
    occasion: "good morning",
    tone: "romantic",
    length: "medium",
    content: `Good Morning, My Love,

Today, I choose you again.

I choose to love you. I choose to support you. I choose to be patient with you. I choose to be present for you. I choose us.

Every morning, I have the opportunity to make this choice. And every morning, I choose you.

Have a wonderful day, my love.

Yours, today and every day,
[Your Name]`,
  },
];

// ──────────────────────────────────────────────────
// GOOD NIGHT LOVE LETTERS
// ──────────────────────────────────────────────────

const goodNightLetters: LoveLetter[] = [
  {
    id: "gn-1",
    title: "Good Night, My Love",
    recipient: "partner",
    occasion: "good night",
    tone: "tender",
    length: "medium",
    content: `Good Night, My Love,

As the day comes to a close, I find myself thinking of you.

I hope today treated you well. I hope there were moments of joy and meaning.

As you settle into sleep, release the stresses of the day. Let them go.

Know that you are loved. Deeply, completely, without condition.

Sleep well, my love. Dream sweet dreams.

Yours,
[Your Name]`,
  },
  {
    id: "gn-2",
    title: "Rest Your Heart, My Love",
    recipient: "partner",
    occasion: "good night",
    tone: "tender",
    length: "medium",
    content: `Rest Your Heart, My Love,

The day is done, and it is time to lay down your burdens.

Rest your mind. Stop the endless thinking.

Rest your body. Feel the comfort of your bed.

Rest your heart. Let go of any hurts.

Sleep peacefully. You are safe. You are loved. You are cherished.

Good night.

With all my love,
[Your Name]`,
  },
  {
    id: "gn-3",
    title: "Dream Of Us Tonight",
    recipient: "partner",
    occasion: "good night",
    tone: "romantic",
    length: "medium",
    content: `Dream Of Us Tonight, My Love,

As you drift off to sleep, I hope your dreams are filled with beautiful things.

I hope you dream of us. Of the way we laugh together, the way we hold each other.

I hope you dream of our memories. The moments that made us smile.

I hope you dream of our potential. The beautiful future that awaits us.

And when you wake, may a sense of peace and love linger with you.

Sleep well, my darling.

I love you. Good night.

Yours,
[Your Name]`,
  },
  {
    id: "gn-4",
    title: "Laying Down The Day With You In My Heart",
    recipient: "partner",
    occasion: "good night",
    tone: "tender",
    length: "medium",
    content: `My Love,

Another day has passed, and I am laying it down with you in my heart.

Before I sleep, I want you to know: I am grateful for you. I am proud of you. I am here for you.

Sleep well, my love. I will see you in my dreams.

I love you. Good night.

Yours always,
[Your Name]`,
  },
  {
    id: "gn-5",
    title: "Sending You Love As You Sleep",
    recipient: "partner",
    occasion: "good night",
    tone: "tender",
    length: "medium",
    content: `Sending You Love As You Sleep, My Darling,

I am sending you peace, to calm any anxieties. I am sending you comfort, to ease any tensions. I am sending you warmth, to chase away loneliness.

I am sending you my love. The deepest, truest love I have to give.

Sleep peacefully, knowing that you are loved beyond measure.

Good night, my love.

Yours,
[Your Name]`,
  },
  {
    id: "gn-6",
    title: "The Last Thought Of My Night",
    recipient: "partner",
    occasion: "good night",
    tone: "romantic",
    length: "medium",
    content: `The Last Thought Of My Night, My Love,

Before I close my eyes, I want you to know that you are the last thought on my mind.

I think about the moments we shared today.

I think about how lucky I am.

I think about tomorrow and the promise of new moments with you.

You are the last thought of my night, and you will be the first of my morning.

Sleep well, my love.

I love you. Good night.

Yours,
[Your Name]`,
  },
  {
    id: "gn-7",
    title: "Let The Stars Remind You Of My Love",
    recipient: "partner",
    occasion: "good night",
    tone: "romantic",
    length: "medium",
    content: `Good Night, My Love,

Look up at the stars tonight. Let them remind you of my love.

Each one is a promise, a hope, a prayer for you.

The brightest stars represent the moments of pure joy we have shared.

The constellations tell the story of us.

And if the sky is cloudy, know that the stars are still there. Just as my love is always there.

Good night, my love.

I love you,
[Your Name]`,
  },
  {
    id: "gn-8",
    title: "Closing The Day With Gratitude For You",
    recipient: "partner",
    occasion: "good night",
    tone: "grateful",
    length: "medium",
    content: `My Love,

As I close this day, I do so with a heart full of gratitude. And at the top of my list is you.

I am grateful for your existence. For your love. For our connection. For today. For tomorrow.

Thank you for being you.

Sleep well, my love.

Good night. I love you.

Yours,
[Your Name]`,
  },
  {
    id: "gn-9",
    title: "May Your Dreams Be Sweet",
    recipient: "partner",
    occasion: "good night",
    tone: "tender",
    length: "medium",
    content: `May Your Dreams Be Sweet, My Love,

As you journey into the world of dreams, I hope you find peace and beauty there.

May your dreams be filled with joy, love, hope, and peace.

And when you wake, may the sweetness of your dreams linger.

Sleep well, my love. Sweet dreams.

I love you. Good night.

Yours always,
[Your Name]`,
  },
  {
    id: "gn-10",
    title: "Until Morning Finds Us Again",
    recipient: "partner",
    occasion: "good night",
    tone: "romantic",
    length: "medium",
    content: `Until Morning Finds Us Again, My Love,

Night has fallen, and the world is settling into stillness.

You are the last chapter of my day.

Sleep is a small separation, but it is not an ending. Morning will bring us together again.

Until then, know that you are loved. You are cherished.

Rest well, my love. I will see you in my dreams.

Good night. I love you. Until tomorrow.

Yours, through every night and day,
[Your Name]`,
  },
];

// ──────────────────────────────────────────────────
// MISSING YOU LETTERS
// ──────────────────────────────────────────────────

const missingYouLetters: LoveLetter[] = [
  {
    id: "miss-1",
    title: "I Miss You More Than Words Can Say",
    recipient: "partner",
    occasion: "missing you",
    tone: "emotional",
    length: "long",
    content: `My Love,

The silence in this room is deafening without you. I find myself looking at the places where you usually sit, expecting to see you there. I reach for you in bed, only to find empty space.

Distance has a cruel way of making the heart ache. Every moment without you feels like an eternity.

I miss the way you laugh at my terrible jokes. I miss the way you hold my hand when we walk. I miss the way you kiss me goodnight. I miss the sound of your voice.

But even though we are apart, I find comfort in knowing that you are thinking of me too. I find strength in the love we share.

I count down the days until I can hold you again.

I love you. I miss you. I cannot wait to see you.

Yours, across any distance,
[Your Name]`,
  },
  {
    id: "miss-2",
    title: "The Distance Only Makes My Heart Grow Fonder",
    recipient: "partner",
    occasion: "long distance",
    tone: "emotional",
    length: "long",
    content: `My Dearest,

They say absence makes the heart grow fonder. If that is true, then my heart must be overflowing with love for you.

I find myself thinking about all the little things I take for granted. The way you play with my hair. The way you steal fries from my plate. The way you wrap your arms around me from behind.

I miss your smell, your touch, your voice. I miss falling asleep next to you.

But you know what helps? Knowing that this distance is temporary. Knowing that every day apart brings us one day closer.

I am saving up all my hugs, all my kisses, for the moment I see you again.

I love you. Stay strong, my love.

Forever yours,
[Your Name]`,
  },
  {
    id: "miss-3",
    title: "Thinking Of You Always",
    recipient: "partner",
    occasion: "missing you",
    tone: "tender",
    length: "medium",
    content: `My Love,

Just wanted to let you know that I have been thinking about you all day.

I came across something today that reminded me of you, and it made me smile.

I hope you are having a good day. I hope you know how much you are loved.

Counting down the days until I can hold you again.

I love you,
[Your Name]`,
  },
  {
    id: "miss-4",
    title: "My Heart Is Wherever You Are",
    recipient: "partner",
    occasion: "missing you",
    tone: "romantic",
    length: "long",
    content: `My Darling,

They say home is not a place, it is a feeling. For me, home is wherever you are.

That is why, even when I am in our home, it does not feel complete without you.

I keep looking at pictures of us, reliving our favorite memories.

But here is the beautiful truth — even though we are apart, my heart is with you. It travels across the miles to be by your side.

My love transcends physical distance. It flows across any separation.

Carry my love with you like a warm blanket.

I love you — today, tomorrow, and always.

Yours,
[Your Name]`,
  },
  {
    id: "miss-5",
    title: "The Empty Space Beside Me",
    recipient: "partner",
    occasion: "missing you",
    tone: "emotional",
    length: "long",
    content: `My Love,

I woke up this morning and reached for you. But instead of finding your warm body beside me, my hand met empty space.

The empty space beside me is a constant reminder that you are not here.

But I have come to realize that this empty space is also filled with something. It is filled with memories of you being there. It is filled with anticipation of you being there again.

The empty space beside me is not truly empty. It is filled with hope.

I miss you. But I hold on to the hope that soon, the empty space will be filled with you again.

I love you. Come back to me soon.

Yours, waiting for you,
[Your Name]`,
  },
  {
    id: "miss-6",
    title: "Counting Every Moment Until You Return",
    recipient: "partner",
    occasion: "missing you",
    tone: "tender",
    length: "medium",
    content: `My Love,

I find myself counting. Counting the days, the hours, the minutes until you return.

I have a countdown on my phone. Each day that passes is one step closer to you.

But I am learning to find joy in the waiting, to appreciate the anticipation.

I am learning to be present in my own life, even as I look forward to sharing it with you again.

I cannot wait to see you. Until then, know that you are loved.

Yours,
[Your Name]`,
  },
  {
    id: "miss-7",
    title: "What I Would Give To Hold You",
    recipient: "partner",
    occasion: "missing you",
    tone: "emotional",
    length: "medium",
    content: `My Love,

What I would give to hold you right now.

I would trade a thousand ordinary moments for one moment in your embrace.

But since I cannot hold you, I will hold you in my thoughts. I will touch you in my dreams. I will be with you in spirit.

I close my eyes and imagine our reunion. The moment I see you again.

The waiting is hard. But you are worth every moment of it.

I love you. I miss you.

Yours, longing for you,
[Your Name]`,
  },
  {
    id: "miss-8",
    title: "You Are Never Far From My Thoughts",
    recipient: "partner",
    occasion: "missing you",
    tone: "tender",
    length: "medium",
    content: `My Love,

Distance may separate our bodies, but it cannot separate our hearts. You are never far from my thoughts.

When I see something beautiful, I think of you. When I hear something funny, I imagine telling you. You are woven into the fabric of my daily experience.

I feel your presence in unexpected moments. A memory that brings a smile. A song that reminds me of us.

In these small ways, you are always with me.

I love you. I miss you. But I carry you with me always.

Yours,
[Your Name]`,
  },
  {
    id: "miss-9",
    title: "The Reunion Will Be Worth The Wait",
    recipient: "partner",
    occasion: "long distance",
    tone: "romantic",
    length: "medium",
    content: `My Love,

When the waiting feels unbearable, I remind myself: the reunion will be worth every moment of separation.

I imagine our reunion in vivid detail. The moment I see you, my heart will leap. The moment we embrace, all the distance will melt away.

I think about all the things I want to do with you when we are together again. Simple things that I will never take for granted.

The reunion will be worth the wait. I believe that with my whole heart.

I love you. See you soon.

Yours, counting down,
[Your Name]`,
  },
  {
    id: "miss-10",
    title: "My Love Travels The Distance To You",
    recipient: "partner",
    occasion: "long distance",
    tone: "emotional",
    length: "long",
    content: `My Love,

I am sending you this letter knowing that my words will travel the distance between us.

Distance has a way of making everything more intense. But it also amplifies gratitude and appreciation.

I appreciate you more because of this distance. I never forget how lucky I am.

I am grateful for your patience, your commitment, your faith in us. Long distance relationships are not easy, but you have all the qualities that make them work.

I am grateful for the technology that keeps us connected.

Most of all, I am grateful for the love we share. It has been tested by distance and has proven itself strong.

My love travels the distance to you. It crosses every mile, every time zone. And it arrives with you, reminding you that you are loved.

I love you. The distance cannot diminish that.

Yours, across every mile,
[Your Name]`,
  },
];

// ──────────────────────────────────────────────────
// APOLOGY LOVE LETTERS
// ──────────────────────────────────────────────────

const apologyLetters: LoveLetter[] = [
  {
    id: "apol-1",
    title: "From The Depths Of My Heart, I Am Sorry",
    recipient: "partner",
    occasion: "apology",
    tone: "remorseful",
    length: "long",
    content: `My Dearest Love,

I am writing this with a heavy heart, filled with regret for the pain I have caused you. There are no words that can fully express how sorry I am.

I hurt you. Knowing that I am the source of your hurt is a burden that weighs heavily on my soul. The last thing I ever want to do is cause you pain.

I have been reflecting on what happened, trying to understand not just what I did, but why I did it. I want to understand the root of my actions so that I can genuinely change.

I realize that my actions were thoughtless. I was not considering how they would affect you. That is not who I want to be.

You deserve someone who thinks of you first. Someone who considers your feelings in every decision. I failed to be that person.

I know that words alone are not enough. But I want you to know that I am committed to change. I am committed to becoming the partner you deserve.

Please give me the chance to show you that I can be better. That I will be better.

I love you, and I am so deeply sorry.

With remorse and hope,
[Your Name]`,
  },
  {
    id: "apol-2",
    title: "Please Forgive Me",
    recipient: "partner",
    occasion: "apology",
    tone: "remorseful",
    length: "long",
    content: `My Love,

I am sitting here trying to find the right words to ask for your forgiveness. But no words seem adequate for the hurt I have caused.

I made a mistake. I hurt you. And I would give anything to undo what happened, but I cannot. All I can do is apologize and promise to do better.

I know that forgiveness is not something I am entitled to. It is a gift that you may or may not choose to give me. But I am asking, humbly and sincerely, for that gift.

I love you. I have always loved you. And the thought of losing you because of my thoughtlessness is unbearable.

Please give me a chance to make things right. Please give me a chance to show you that I can be the partner you deserve.

I am sorry. From the bottom of my heart, I am sorry.

Yours, hoping for forgiveness,
[Your Name]`,
  },
  {
    id: "apol-3",
    title: "I Let You Down, And I Am Sorry",
    recipient: "partner",
    occasion: "apology",
    tone: "remorseful",
    length: "medium",
    content: `My Love,

I let you down. And I am sorry.

You trusted me, and I failed that trust. You believed in me, and I disappointed you.

I cannot change what happened. But I can learn from it. I can grow from it. I can become better because of it.

You deserve someone who learns from their mistakes. Who grows from their failures. Who becomes better because of their love for you.

I want to be that person.

Please give me the chance to prove that I can be.

I love you. I am sorry.

Yours,
[Your Name]`,
  },
  {
    id: "apol-4",
    title: "My Heart Aches For The Pain I Caused",
    recipient: "partner",
    occasion: "apology",
    tone: "emotional",
    length: "long",
    content: `My Love,

My heart aches knowing that I caused you pain. I cannot stop thinking about the hurt in your eyes, the disappointment in your voice.

I love you. I have always loved you. Please do not doubt that.

What I did was wrong, and I take full responsibility for it. There are no excuses, no justifications. I made a choice, and it was the wrong one.

But I want you to know that I have learned from this. I have reflected deeply on what led to my actions, and I am committed to never repeating them.

You are too important to me to lose. Our relationship is too precious to throw away.

I am sorry. Truly, deeply, sorry.

Yours, with a repentant heart,
[Your Name]`,
  },
  {
    id: "apol-5",
    title: "An Open Letter Of Apology",
    recipient: "partner",
    occasion: "apology",
    tone: "remorseful",
    length: "long",
    content: `To My Beloved,

I am writing this letter to apologize. Not because it is easy, but because you deserve it.

You deserve honesty. You deserve accountability. You deserve someone who can admit when they are wrong.

I was wrong. I hurt you, and I am sorry.

I know that an apology cannot erase what happened. But I hope it can be a step toward healing. I hope it can be a step toward rebuilding the trust I damaged.

I want to earn back your trust. I want to show you that I am worthy of your love and forgiveness.

I will do whatever it takes to make things right.

I love you. I am sorry.

Yours, working to be better,
[Your Name]`,
  },
  {
    id: "apol-6",
    title: "I Take Full Responsibility",
    recipient: "partner",
    occasion: "apology",
    tone: "remorseful",
    length: "medium",
    content: `My Love,

I take full responsibility for my actions. There are no excuses, no blame to shift. I made a choice, and it was wrong.

I hurt you, and for that I am deeply sorry.

I know that trust takes time to rebuild. I know that forgiveness is not automatic. But I am willing to put in the time and effort.

I love you. I value our relationship. And I will do everything in my power to make things right.

Please forgive me.

Yours,
[Your Name]`,
  },
  {
    id: "apol-7",
    title: "Learning From My Mistakes",
    recipient: "partner",
    occasion: "apology",
    tone: "reflective",
    length: "long",
    content: `My Love,

I have been doing a lot of thinking since our argument. And I realize that I was wrong.

I was so focused on being right that I forgot what truly mattered — us. I let my pride get in the way of our connection. I chose winning over understanding.

I am sorry. I should have listened more and defended less. I should have tried to understand your perspective instead of pushing mine.

I am learning from this mistake. I am learning that being right is not as important as being connected. I am learning to choose us over being right.

Thank you for being patient with me as I learn and grow.

I love you.

Yours, always learning,
[Your Name]`,
  },
  {
    id: "apol-8",
    title: "Please Give Me Another Chance",
    recipient: "partner",
    occasion: "apology",
    tone: "pleading",
    length: "medium",
    content: `My Love,

I am asking you, with all my heart, to give me another chance.

I know I messed up. I know I hurt you. But I am not defined by my worst moment. I am defined by how I rise from it.

Let me show you that I can rise. Let me show you that I can be better.

I love you, and I am willing to do whatever it takes to make things right.

Please give me another chance.

Yours, hoping for one more chance,
[Your Name]`,
  },
  {
    id: "apol-9",
    title: "The Thought Of Losing You Is Unbearable",
    recipient: "partner",
    occasion: "apology",
    tone: "emotional",
    length: "long",
    content: `My Love,

The thought of losing you is unbearable. It keeps me up at night. It haunts my thoughts.

I cannot imagine my life without you. You are woven into every part of my existence.

That is why the thought that I might have damaged our relationship is so terrifying. I cannot bear the idea that my mistake might cost me the most important person in my life.

I am sorry. I am so deeply sorry.

I will do whatever it takes to make this right. I will go to therapy, I will read books, I will learn new ways of communicating. Whatever it takes.

Please do not give up on us.

I love you,
[Your Name]`,
  },
  {
    id: "apol-10",
    title: "I Love You, And I Am Sorry",
    recipient: "partner",
    occasion: "apology",
    tone: "remorseful",
    length: "medium",
    content: `I Love You, And I Am Sorry.

Those are the words that have been running through my mind. Two truths that exist together.

I love you. That has never changed, even in my darkest moments.

And I am sorry. For what I did, for the pain I caused, for the trust I broke.

I know that I have work to do. I know that rebuilding what was damaged will take time. I am ready to do that work.

All I ask is that you let me try.

I love you. I am sorry. Please forgive me.

Yours,
[Your Name]`,
  },
];

// ──────────────────────────────────────────────────
// ANNIVERSARY LETTERS
// ──────────────────────────────────────────────────

const anniversaryLetters: LoveLetter[] = [
  {
    id: "ann-1",
    title: "Happy Anniversary To My Better Half",
    recipient: "partner",
    occasion: "anniversary",
    tone: "romantic",
    length: "long",
    content: `My Love,

Happy Anniversary. Today marks another year of loving you, and I would do it all over again a thousand times.

Looking back at our journey together, I am filled with gratitude. We have shared so many beautiful moments — the laughs, the tears, the adventures, the quiet nights in.

You have taught me so much about love, about patience, about what it means to truly commit to someone.

I love you more today than I did yesterday, but not as much as I will tomorrow.

Here is to us, to our love, and to many more years of happiness together.

I love you,
[Your Name]`,
  },
  {
    id: "ann-2",
    title: "Another Year Of Loving You",
    recipient: "partner",
    occasion: "anniversary",
    tone: "reflective",
    length: "long",
    content: `My Dearest,

Another year has passed, and my love for you has only grown deeper.

I remember being nervous, excited, hopeful when we first met. I never could have imagined that the person I was getting to know would become my entire world.

This past year has been beautiful. We have created memories I will treasure forever.

Thank you for being my partner, my confidante, my best friend.

I look forward to spending the rest of my life with you.

Happy anniversary, my love.

Yours forever,
[Your Name]`,
  },
  {
    id: "ann-3",
    title: "Celebrating Us Today And Always",
    recipient: "partner",
    occasion: "anniversary",
    tone: "celebratory",
    length: "medium",
    content: `My Love,

Happy Anniversary! Today is all about celebrating us — our love, our journey, our future.

I cannot believe how lucky I am to have you in my life. You make every day brighter.

Thank you for being the most amazing partner I could have ever asked for.

Here is to us, to our love story, and to many more beautiful chapters ahead.

I love you more than words can say.

Happy anniversary,
[Your Name]`,
  },
  {
    id: "ann-4",
    title: "A Year Of Beautiful Memories",
    recipient: "partner",
    occasion: "anniversary",
    tone: "emotional",
    length: "long",
    content: `My Love,

As I sit here thinking about our anniversary, I am flooded with memories of our time together.

This past year has been a beautiful chapter in our love story. We have added so many pages — some filled with joy, others with challenges that strengthened us.

I think about the future we are building together, and my heart fills with hope.

Thank you for choosing me, for loving me, for being my home.

Happy anniversary, my love. Here is to us.

With all my heart,
[Your Name]`,
  },
  {
    id: "ann-5",
    title: "To Many More Years Of Love",
    recipient: "partner",
    occasion: "anniversary",
    tone: "romantic",
    length: "medium",
    content: `My Darling,

Happy Anniversary. Today reminds me of just how blessed I am to have you in my life.

You are my rock, my safe place, my greatest love.

I promise to love you, cherish you, and stand by you for all the years to come.

I love you,
[Your Name]`,
  },
  {
    id: "ann-6",
    title: "The Best Years Of My Life",
    recipient: "partner",
    occasion: "anniversary",
    tone: "romantic",
    length: "long",
    content: `My Love,

They say the best years of your life are the ones you spend with the people you love. If that is true, then every year with you has been the best year of my life.

I look back at the time we have shared and I am amazed at how much we have grown together. We have faced challenges that tested us, celebrated victories that lifted us, and loved each other through it all.

You have made my life richer, fuller, more meaningful. You have brought joy to my darkest days and light to my shadows.

I cannot wait to see what the next year brings. And the year after that. And all the years beyond.

Happy anniversary, my love.

Yours, for all the years,
[Your Name]`,
  },
  {
    id: "ann-7",
    title: "Thank You For Another Amazing Year",
    recipient: "partner",
    occasion: "anniversary",
    tone: "grateful",
    length: "medium",
    content: `My Love,

Thank you for another amazing year.

Thank you for the laughter, the adventures, the quiet moments. Thank you for your patience, your kindness, your love.

Being with you is the greatest joy of my life. Every day with you is a gift.

Happy anniversary. I love you.

Yours gratefully,
[Your Name]`,
  },
  {
    id: "ann-8",
    title: "Reflecting On Our Beautiful Journey",
    recipient: "partner",
    occasion: "anniversary",
    tone: "reflective",
    length: "long",
    content: `My Dearest,

On this anniversary, I find myself reflecting on our beautiful journey.

We started as two strangers who took a chance on each other. We grew into partners, best friends, lovers. We built a life together, one day at a time.

There were moments of doubt, moments of difficulty. But we never gave up. We held on to each other and to the belief that we were worth fighting for.

And look at us now. Stronger, wiser, more in love than ever.

Thank you for every step of this journey. I would not want to walk it with anyone else.

Happy anniversary.

Yours, every step of the way,
[Your Name]`,
  },
  {
    id: "ann-9",
    title: "The Gift Of Another Year With You",
    recipient: "partner",
    occasion: "anniversary",
    tone: "grateful",
    length: "medium",
    content: `My Love,

Another year with you is the greatest gift I could ever receive.

Time with you is never wasted. Every moment, every memory, every experience is a treasure.

I do not take a single day with you for granted. I know how fortunate I am to have you in my life.

Thank you for another beautiful year. I look forward to many more.

Happy anniversary. I love you.

Yours,
[Your Name]`,
  },
  {
    id: "ann-10",
    title: "You Are My Happily Ever After",
    recipient: "partner",
    occasion: "anniversary",
    tone: "romantic",
    length: "long",
    content: `My Love,

Every love story deserves a happily ever after. And you are mine.

Before I met you, I did not know if happily ever after was real. It seemed like a concept reserved for fairytales, not for real life. But then I found you, and I realized that happily ever after is not a destination we arrive at. It is something we create, every day, together.

You make every day feel like a celebration. You make ordinary moments feel magical. You make love feel effortless.

On this anniversary, I want you to know that you are my happily ever after. Not because our life is perfect, but because it is ours. Not because we never face challenges, but because we face them together.

I love you more with every passing year. Happy anniversary.

Your happily ever after,
[Your Name]`,
  },
];

// ──────────────────────────────────────────────────
// BIRTHDAY LOVE LETTERS
// ──────────────────────────────────────────────────

const birthdayLetters: LoveLetter[] = [
  {
    id: "bday-1",
    title: "Happy Birthday To My Beautiful Partner",
    recipient: "partner",
    occasion: "birthday",
    tone: "celebratory",
    length: "long",
    content: `My Love,

Happy Birthday! Today is a celebration of you — your life, your love, your beautiful existence.

I am so grateful that you were born. I know that sounds simple, but think about it. Out of all the possibilities, out of all the moments in history, you came into this world. And because you did, my life became infinitely better.

You are a gift. Not just to me, but to everyone who knows you. Your kindness, your warmth, your light — they make the world a better place.

On your birthday, I want you to feel celebrated. I want you to feel loved. I want you to know how much you mean to me.

You deserve all the happiness in the world today and every day.

Happy birthday, my love. I love you.

Yours,
[Your Name]`,
  },
  {
    id: "bday-2",
    title: "Celebrating The Day You Came Into The World",
    recipient: "partner",
    occasion: "birthday",
    tone: "celebratory",
    length: "long",
    content: `My Dearest,

Today, we celebrate the day you came into this world. And I cannot help but think about how lucky I am that you did.

Your existence has changed my life in ways I could never have imagined. You have brought joy, love, and meaning to my world.

On your birthday, I want to celebrate not just the day you were born, but the person you have become. You are kind, strong, beautiful, and incredible. You inspire me every day.

I hope today brings you as much joy as you bring to my life every single day.

Happy birthday, my love.

With all my heart,
[Your Name]`,
  },
  {
    id: "bday-3",
    title: "A Birthday Letter Full Of Love",
    recipient: "partner",
    occasion: "birthday",
    tone: "romantic",
    length: "medium",
    content: `My Love,

Happy Birthday! Today is all about you, and I want to fill it with love.

I love you. I celebrate you. I am grateful for you.

You make my world brighter just by being in it. Your smile lights up my darkest days.

I hope your birthday is as wonderful as you are.

I love you,
[Your Name]`,
  },
  {
    id: "bday-4",
    title: "Another Year Of You, Another Year Of Joy",
    recipient: "partner",
    occasion: "birthday",
    tone: "celebratory",
    length: "long",
    content: `My Love,

Another year of you in this world means another year of joy for me.

Every year with you has been a gift. Your presence in my life has made everything better. The good times are brighter, the hard times are easier, and the ordinary times are more meaningful.

On your birthday, I want to celebrate the wonderful person you are. You are kind, thoughtful, passionate, and beautiful. You are everything I ever wanted and more.

I hope this year brings you everything you have been dreaming of. You deserve it all.

Happy birthday, my love.

Yours,
[Your Name]`,
  },
  {
    id: "bday-5",
    title: "To The One Who Makes Life Beautiful",
    recipient: "partner",
    occasion: "birthday",
    tone: "grateful",
    length: "medium",
    content: `To The One Who Makes Life Beautiful,

Happy Birthday! You make life beautiful just by being in it.

Your presence turns ordinary days into celebrations. Your love fills my heart with joy.

I am so grateful that you were born, that you exist, that you are mine.

I hope your birthday is filled with as much happiness as you bring to my life.

I love you,
[Your Name]`,
  },
  {
    id: "bday-6",
    title: "The World Is Better Because You Are In It",
    recipient: "partner",
    occasion: "birthday",
    tone: "celebratory",
    length: "long",
    content: `My Love,

The world is better because you are in it.

Think about all the lives you have touched. All the people who are happier because they know you. All the moments of kindness you have shared. Your presence in this world makes a difference.

On your birthday, I want you to know that you matter. You matter to me, to our loved ones, to the world.

I am so grateful that you were born. I am so grateful that our paths crossed.

Happy birthday, my love. You are a gift to the world.

Yours,
[Your Name]`,
  },
  {
    id: "bday-7",
    title: "Celebrating You Today And Always",
    recipient: "partner",
    occasion: "birthday",
    tone: "celebratory",
    length: "medium",
    content: `My Love,

Today we celebrate you. Not just your birthday, but you — the incredible person you are.

I celebrate your kindness, your strength, your humor, your love.

I celebrate the way you make me feel, the way you care for others, the way you light up every room you enter.

You deserve to be celebrated. Today and every day.

Happy birthday, my love.

Yours,
[Your Name]`,
  },
  {
    id: "bday-8",
    title: "A Birthday Wish For My Love",
    recipient: "partner",
    occasion: "birthday",
    tone: "romantic",
    length: "medium",
    content: `My Love,

On your birthday, I have one wish for you: that you feel as loved as you make me feel every day.

You deserve a lifetime of happiness, and I will spend my life trying to give it to you.

Happy birthday, my darling.

I love you,
[Your Name]`,
  },
  {
    id: "bday-9",
    title: "Thank You For Being Born",
    recipient: "partner",
    occasion: "birthday",
    tone: "grateful",
    length: "long",
    content: `My Love,

Thank you for being born.

I know that sounds like a strange thing to say, but I mean it with all my heart. Because if you had not been born, I would never have known what it feels like to love someone this deeply.

If you had not been born, I would never have experienced the joy of your laughter, the warmth of your embrace, the comfort of your presence.

If you had not been born, my life would be missing its most beautiful chapter.

Thank you for existing. Thank you for being you. Thank you for being mine.

Happy birthday, my love.

With endless gratitude,
[Your Name]`,
  },
  {
    id: "bday-10",
    title: "The Best Is Yet To Come",
    recipient: "partner",
    occasion: "birthday",
    tone: "celebratory",
    length: "long",
    content: `My Love,

On your birthday, I want to remind you that the best is yet to come.

We have shared so many beautiful moments, but there are so many more waiting for us. Adventures to be had, memories to create, love to deepen.

This next year of your life holds endless possibilities. I cannot wait to walk through them with you.

Happy birthday, my love. Here is to another year of love, laughter, and happiness.

Yours, excited for the future,
[Your Name]`,
  },
];

// ──────────────────────────────────────────────────
// VALENTINES LOVE LETTERS
// ──────────────────────────────────────────────────

const valentinesLetters: LoveLetter[] = [
  {
    id: "val-1",
    title: "My Valentine, My Love",
    recipient: "partner",
    occasion: "valentine's day",
    tone: "romantic",
    length: "long",
    content: `My Valentine,

On this day of love, I find myself thinking about all the reasons I love you. And I realize that I could fill pages and still not capture everything.

I love the way you smile. I love the way you laugh. I love the way you look at me when you think I am not watching.

I love your kindness, your strength, your passion. I love the way you care about the people and things that matter to you.

I love the way you love me. Fully, without reservation.

You are my Valentine, not just today, but every day. I am grateful for your love.

Happy Valentine's Day, my love.

Yours,
[Your Name]`,
  },
  {
    id: "val-2",
    title: "You Are My Heart's Desire",
    recipient: "partner",
    occasion: "valentine's day",
    tone: "romantic",
    length: "long",
    content: `My Love,

You are my heart's desire. The one I have been searching for, the one I have found, the one I will love forever.

On this Valentine's Day, I want to renew my commitment to you. I choose you, today and always.

I promise to love you, honor you, and cherish you. I promise to be by your side through everything.

You are my Valentine, my love, my everything.

Happy Valentine's Day.

With all my love,
[Your Name]`,
  },
  {
    id: "val-3",
    title: "A Valentine's Day Love Letter",
    recipient: "partner",
    occasion: "valentine's day",
    tone: "romantic",
    length: "medium",
    content: `My Love,

Happy Valentine's Day.

Today is a day to celebrate love, and I want to celebrate my love for you.

You are the most incredible person I know. You make my life better in every way.

I love you more than words can express.

Happy Valentine's Day, my darling.

Yours,
[Your Name]`,
  },
  {
    id: "val-4",
    title: "Every Day With You Is Valentine's Day",
    recipient: "partner",
    occasion: "valentine's day",
    tone: "romantic",
    length: "long",
    content: `My Love,

Every day with you feels like Valentine's Day. Because every day, I am reminded of how lucky I am to have you.

Every day, you give me reasons to love you more. Every day, you show me what true love looks like.

So while today is a special day to celebrate love, I celebrate our love every single day.

You are my Valentine, today and always.

I love you,
[Your Name]`,
  },
  {
    id: "val-5",
    title: "You Are The Greatest Love Of My Life",
    recipient: "partner",
    occasion: "valentine's day",
    tone: "passionate",
    length: "long",
    content: `My Love,

You are the greatest love of my life. Not just on Valentine's Day, but every day.

I have loved before, but never like this. Never with this depth, this intensity, this completeness.

You have shown me what love truly means. You have given me a love that I never knew was possible.

On this Valentine's Day, I want you to know that you are my everything.

I love you,
[Your Name]`,
  },
  {
    id: "val-6",
    title: "Roses Are Red, My Love Is True",
    recipient: "partner",
    occasion: "valentine's day",
    tone: "playful",
    length: "medium",
    content: `My Love,

Roses are red, violets are blue. I am not a poet, but my love for you is true.

Okay, I will stop with the poetry and speak from the heart.

I love you. I am grateful for you. I am lucky to have you.

Happy Valentine's Day.

Love you,
[Your Name]`,
  },
  {
    id: "val-7",
    title: "A Heart Full Of Love For You",
    recipient: "partner",
    occasion: "valentine's day",
    tone: "romantic",
    length: "medium",
    content: `My Love,

My heart is full of love for you. It overflows with gratitude, joy, and affection.

You are the recipient of all my love, all my devotion, all my heart.

On this Valentine's Day, I want you to know that my love for you is endless.

Happy Valentine's Day, my love.

Yours,
[Your Name]`,
  },
  {
    id: "val-8",
    title: "Celebrating Our Love Today",
    recipient: "partner",
    occasion: "valentine's day",
    tone: "celebratory",
    length: "long",
    content: `My Love,

Today, we celebrate our love. And what a beautiful love it is.

It is a love that has grown and deepened over time. A love that has been tested and proven strong. A love that I am grateful for every single day.

I celebrate you today. I celebrate the way you love me. I celebrate the life we have built together.

Happy Valentine's Day, my love. I am so glad you are mine.

Yours,
[Your Name]`,
  },
  {
    id: "val-9",
    title: "You Make My World Beautiful",
    recipient: "partner",
    occasion: "valentine's day",
    tone: "romantic",
    length: "medium",
    content: `My Love,

You make my world beautiful. Every color is brighter, every song is sweeter, every moment is more meaningful because you are in my life.

On this Valentine's Day, I want to thank you for making my world beautiful.

You are my Valentine, my love, my everything.

Happy Valentine's Day.

I love you,
[Your Name]`,
  },
  {
    id: "val-10",
    title: "Forever My Valentine",
    recipient: "partner",
    occasion: "valentine's day",
    tone: "romantic",
    length: "long",
    content: `My Love,

You are forever my Valentine. Not just on February 14th, but on every day of every year.

My love for you does not follow a calendar. It is not confined to special occasions. It is constant, steady, unwavering.

But I am glad that there is a day dedicated to celebrating love. Because it gives me an opportunity to tell you, in case you ever forget, how much you mean to me.

You are my Valentine, today, tomorrow, and always.

I love you,
[Your Name]`,
  },
];

// ──────────────────────────────────────────────────
// LONG DISTANCE LETTERS
// ──────────────────────────────────────────────────

const longDistanceLetters: LoveLetter[] = [
  {
    id: "ld-1",
    title: "Across The Miles, My Love Reaches You",
    recipient: "partner",
    occasion: "long distance",
    tone: "emotional",
    length: "long",
    content: `My Love,

The miles between us are many, but my love for you travels faster than any distance. It crosses oceans, mountains, and time zones just to reach you.

I will not pretend that this is easy. Some days are harder than others. I miss your touch, your voice, your presence.

But I hold on to the belief that our love is worth the distance. That every day apart is an investment in a future where we never have to say goodbye again.

Until we are together again, I will keep loving you from afar.

I love you. Distance means so little when someone means so much.

Yours, across every mile,
[Your Name]`,
  },
  {
    id: "ld-2",
    title: "Our Love Knows No Distance",
    recipient: "partner",
    occasion: "long distance",
    tone: "romantic",
    length: "long",
    content: `My Dearest,

They say that love knows no distance, and I am learning that to be true. Even though we are separated by miles, I feel you with me every single day.

I feel you in the warmth of the morning sun. I feel you in the gentle breeze. I feel you in the stars at night.

Our love has been tested by distance, and it has proven to be unbreakable. If we can survive this, we can survive anything.

Stay strong, my love. We are in this together.

I love you, always and forever.

Yours,
[Your Name]`,
  },
  {
    id: "ld-3",
    title: "Until I Hold You Again",
    recipient: "partner",
    occasion: "long distance",
    tone: "emotional",
    length: "short",
    content: `My Love,

Just a short note to tell you that I am thinking of you.

I was looking at pictures of us today. Your smile made me smile and cry at the same time.

Hang in there, my love. This distance is temporary, but our love is forever.

Cannot wait to hold you again.

I love you,
[Your Name]`,
  },
  {
    id: "ld-4",
    title: "A Love That Bridges Any Distance",
    recipient: "partner",
    occasion: "long distance",
    tone: "romantic",
    length: "long",
    content: `My Darling,

Sometimes I wonder how many miles we will have to endure before we finally close this distance. And then I realize — I would travel a million miles if at the end of it all, I get to be with you.

You are worth every mile. You are worth every tear, every lonely night.

This journey has taught me the true meaning of commitment. Choosing to love someone from a distance takes real strength. And I am so proud of us for having that strength.

One day, we will look back at this time and smile. We will know that true love conquers all.

Until then, I will keep building this bridge of love that connects us.

Forever yours,
[Your Name]`,
  },
  {
    id: "ld-5",
    title: "Counting Down The Days",
    recipient: "partner",
    occasion: "long distance",
    tone: "tender",
    length: "short",
    content: `My Love,

I have a countdown on my phone. It tells me how many days until I see you again.

Every day that passes is one day closer to you.

I love you more than I ever thought I could love anyone.

See you soon, my love.

Yours,
[Your Name]`,
  },
  {
    id: "ld-6",
    title: "The Distance Is Teaching Us",
    recipient: "partner",
    occasion: "long distance",
    tone: "reflective",
    length: "long",
    content: `My Love,

This distance is teaching us things that we could not learn any other way.

It is teaching us patience. Waiting for each other, trusting the process, believing in our future.

It is teaching us communication. We cannot rely on physical presence, so we have learned to express ourselves with words.

It is teaching us gratitude. We never take our time together for granted. Every moment is precious.

It is teaching us strength. We are building a love that can withstand anything.

When we finally close this distance, we will be stronger, wiser, and more grateful than couples who never had to wait.

This distance is not our enemy. It is our teacher.

I love you,
[Your Name]`,
  },
  {
    id: "ld-7",
    title: "Thinking Of You Across The Miles",
    recipient: "partner",
    occasion: "long distance",
    tone: "tender",
    length: "medium",
    content: `My Love,

Thinking of you across the miles.

I wonder what you are doing right now. I hope you are happy. I hope you are taking care of yourself.

I am counting the moments until we can be together again.

Until then, know that you are loved, missed, and cherished.

Yours,
[Your Name]`,
  },
  {
    id: "ld-8",
    title: "The Same Moon, The Same Love",
    recipient: "partner",
    occasion: "long distance",
    tone: "romantic",
    length: "long",
    content: `My Love,

Tonight, look up at the moon. We may be in different places, but we are looking at the same moon. And that connects us.

We are sharing the same stars, the same sky, the same universe. And most importantly, we are sharing the same love.

Distance cannot diminish what we have. It cannot touch the love that lives in our hearts.

So when you miss me, look at the moon. Know that I am looking at it too. And know that my love for you is as constant as the stars.

I love you, across any distance.

Yours,
[Your Name]`,
  },
  {
    id: "ld-9",
    title: "Every Goodbye Brings Us Closer To Forever",
    recipient: "partner",
    occasion: "long distance",
    tone: "emotional",
    length: "medium",
    content: `My Love,

Every goodbye is hard. My heart aches every time we part.

But I have come to see our goodbyes differently. Every goodbye is a promise of a hello. Every goodbye brings us one step closer to the day when we will not have to say it anymore.

So I will say goodbye with a smile, knowing that it is bringing us closer to forever.

I love you. See you soon.

Yours,
[Your Name]`,
  },
  {
    id: "ld-10",
    title: "Our Love Is Worth Every Mile",
    recipient: "partner",
    occasion: "long distance",
    tone: "romantic",
    length: "long",
    content: `My Love,

Our love is worth every mile.

Every lonely night, every missed touch, every moment of longing — it is all worth it. Because what we have is rare and precious.

Some people spend their whole lives searching for a love like ours. We found it. And even though distance challenges us, it cannot break us.

I would rather have a long-distance relationship with you than a close-distance relationship with anyone else.

Because you are worth it. We are worth it.

I love you, and I will keep loving you across every mile.

Yours, completely,
[Your Name]`,
  },
];

// ──────────────────────────────────────────────────
// FIRST LOVE LETTER
// ──────────────────────────────────────────────────

const firstLoveLetterArray: LoveLetter[] = [
  {
    id: "first-1",
    title: "My First Love Letter To You",
    recipient: "partner",
    occasion: "first love letter",
    tone: "nervous",
    length: "long",
    content: `To You,

I am not sure how to start this letter. I have written it a hundred times in my head, but putting the words on paper feels different. More real. More vulnerable.

I have been wanting to tell you how I feel for a while now. Every time I try to say it in person, the words get stuck. So I am writing them instead.

I like you. I really, truly like you.

I like the way you smile. I like the way you laugh. I like the way your eyes light up when you talk about things you are passionate about.

I like the way you make me feel when I am around you. Like I am the only person in the world. Like everything is going to be okay.

I am not sure if you feel the same way. And that is okay. I just needed you to know.

I hope we can spend more time together. I hope you will give me a chance to show you who I am.

With nervous hope,
[Your Name]`,
  },
  {
    id: "first-2",
    title: "I Have Been Wanting To Tell You",
    recipient: "partner",
    occasion: "first love letter",
    tone: "sweet",
    length: "long",
    content: `Dear You,

I have been wanting to tell you something for a while. Every time we talk, I find myself wanting to say it, but the moment never feels right.

So I am writing this letter.

I think you are amazing. I love spending time with you. Every conversation we have leaves me wanting more.

I find myself thinking about you when we are apart. Wondering what you are doing. Hoping you are thinking about me too.

I do not know what the future holds. But I know that I want you to be a part of it.

I hope this letter does not make things awkward. I just needed you to know how I feel.

Hopefully yours,
[Your Name]`,
  },
  {
    id: "first-3",
    title: "A Letter From The Heart",
    recipient: "partner",
    occasion: "first love letter",
    tone: "romantic",
    length: "medium",
    content: `To My Dearest,

This is my first love letter to you. I hope it is the first of many.

I want you to know that you have captured my heart. From the moment we met, I knew there was something special about you.

You are kind, thoughtful, and beautiful. You make me want to be a better person.

I hope you will give me a chance to show you how much you mean to me.

Yours,
[Your Name]`,
  },
  {
    id: "first-4",
    title: "Taking A Chance On Us",
    recipient: "partner",
    occasion: "first love letter",
    tone: "nervous",
    length: "long",
    content: `Dear You,

I am taking a chance by writing this letter. A chance that you might feel the same way. A chance that this could be the beginning of something beautiful.

I have gotten to know you, and I like what I have seen. You are genuine, kind, and wonderful to be around.

I find myself looking forward to our conversations. I find myself thinking about you when we are apart.

I do not know what will happen after you read this. But I am glad I finally found the courage to write it.

I hope you give us a chance.

Hopefully,
[Your Name]`,
  },
  {
    id: "first-5",
    title: "The Beginning Of Something Beautiful",
    recipient: "partner",
    occasion: "first love letter",
    tone: "romantic",
    length: "medium",
    content: `My Love,

I hope it is not too soon to call you that. But in my heart, that is what you are becoming.

This is the beginning of something beautiful. I can feel it.

I want to explore this connection with you. I want to see where it leads.

You are special. And I am excited to discover all the reasons why.

Yours, at the beginning,
[Your Name]`,
  },
  {
    id: "first-6",
    title: "Words I Have Been Too Shy To Say",
    recipient: "partner",
    occasion: "first love letter",
    tone: "nervous",
    length: "long",
    content: `To You,

These are words I have been too shy to say out loud. So I am writing them instead.

I think about you more than I probably should. I replay our conversations in my mind. I smile when I get a message from you.

I do not know exactly what this feeling is. But I know it is real. I know it is strong. And I know it involves you.

I am not good at expressing my feelings. That is why I am writing this letter. It is easier to be honest when you cannot see me blushing.

So here is my honesty: I like you. A lot. And I hope you feel the same.

Yours, shyly,
[Your Name]`,
  },
  {
    id: "first-7",
    title: "I Could Not Keep This To Myself",
    recipient: "partner",
    occasion: "first love letter",
    tone: "sweet",
    length: "medium",
    content: `Dear You,

I could not keep this to myself any longer.

I have feelings for you. Real, genuine feelings.

You make me happy. You make me smile. You make me want to be a better person.

I hope you will give me a chance to show you how much you mean to me.

Yours,
[Your Name]`,
  },
  {
    id: "first-8",
    title: "A New Chapter Begins",
    recipient: "partner",
    occasion: "first love letter",
    tone: "romantic",
    length: "long",
    content: `To My Dearest,

A new chapter begins today. The chapter where I finally tell you how I feel.

I have been holding back, afraid of rejection, afraid of changing our friendship. But I realized that not telling you would be a bigger regret than telling you and hearing that you do not feel the same.

So here it is: I have fallen for you.

I love the way you think. I love the way you see the world. I love the way you make me feel seen.

I do not know what the next chapter holds. But I hope it includes you.

Yours, starting a new chapter,
[Your Name]`,
  },
  {
    id: "first-9",
    title: "This Is Me Being Vulnerable",
    recipient: "partner",
    occasion: "first love letter",
    tone: "vulnerable",
    length: "long",
    content: `Dear You,

This is me being vulnerable. This is me putting my heart on the line.

I like you. I really, truly like you.

I am scared to admit it. Scared of what it might mean. Scared of losing what we have.

But I am more scared of never knowing what could have been.

So here I am. Being vulnerable. Being honest. Being brave.

I hope you will be gentle with my heart.

Yours, vulnerably,
[Your Name]`,
  },
  {
    id: "first-10",
    title: "Here Goes Nothing... And Everything",
    recipient: "partner",
    occasion: "first love letter",
    tone: "nervous",
    length: "medium",
    content: `To You,

Here goes nothing... and everything.

I have feelings for you. There, I said it.

I do not know how you will react. I do not know what will happen next. But I know that I had to tell you.

You are incredible. You deserve to know how I feel.

I hope this is the beginning of something wonderful.

Yours, hoping,
[Your Name]`,
  },
];

// ──────────────────────────────────────────────────
// PROPOSAL LOVE LETTERS
// ──────────────────────────────────────────────────

const proposalLetters: LoveLetter[] = [
  {
    id: "prop-1",
    title: "Will You Spend Forever With Me?",
    recipient: "partner",
    occasion: "proposal",
    tone: "romantic",
    length: "long",
    content: `My Love,

I have been trying to find the right words to ask you this question. I have rehearsed it a hundred times, but every time I look at you, the words get caught in my throat.

So I am writing them instead.

I want to spend the rest of my life with you.

I want to wake up next to you every morning. I want to fall asleep beside you every night. I want to share every meal, every adventure, every quiet moment with you.

I want to build a home with you. I want to create a family with you. I want to grow old with you.

Life with you is the best life I can imagine. And I do not want to imagine it — I want to live it. With you.

So I am asking you, with all my heart:

Will you marry me?

Yours, forever and always,
[Your Name]`,
  },
  {
    id: "prop-2",
    title: "The Question I Have Been Waiting To Ask",
    recipient: "partner",
    occasion: "proposal",
    tone: "romantic",
    length: "long",
    content: `My Dearest Love,

From the moment I met you, I knew something had changed. I did not know exactly what it was at the time, but I knew that my life would never be the same.

You have become my best friend, my confidante, my greatest love. You have shown me what it means to be truly loved and to love in return.

I cannot imagine my future without you in it. Every dream I have, every goal I set, every hope I hold — you are a part of all of them.

I want to make it official. I want to stand before our loved ones and vow to love you for the rest of my life. I want to call you my husband/wife.

Will you marry me?

With all my love,
[Your Name]`,
  },
  {
    id: "prop-3",
    title: "A Lifetime Begins With One Question",
    recipient: "partner",
    occasion: "proposal",
    tone: "romantic",
    length: "medium",
    content: `My Love,

A lifetime of happiness begins with one question.

Will you marry me?

I have thought about this moment for so long. And now that it is here, all I feel is certainty.

I am certain that I want to spend my life with you. I am certain that you are the one for me.

The only thing I am not certain about is your answer. So I am asking.

Will you make me the happiest person in the world?

Yours, hoping,
[Your Name]`,
  },
  {
    id: "prop-4",
    title: "You Are My Everything, And I Want Forever",
    recipient: "partner",
    occasion: "proposal",
    tone: "emotional",
    length: "long",
    content: `My Love,

You are my everything. My best friend, my partner, my greatest love.

I want forever with you. I know that forever is a long time, but it is not long enough to love you.

I want to marry you. I want to commit to you in front of everyone we love. I want to make promises that I will keep for the rest of my life.

I promise to love you, honor you, and cherish you. I promise to be by your side through everything. I promise to choose you every single day.

All I need is for you to say yes.

Will you marry me?

Yours, forever,
[Your Name]`,
  },
  {
    id: "prop-5",
    title: "The Start Of Our Forever",
    recipient: "partner",
    occasion: "proposal",
    tone: "romantic",
    length: "medium",
    content: `My Love,

Today marks the start of our forever. Because today, I am asking you the most important question I will ever ask.

Will you marry me?

I want to start our forever today. I want to begin the journey of spending the rest of my life with you.

You are my person. My home. My heart.

Please say yes.

Yours, ready for forever,
[Your Name]`,
  },
  {
    id: "prop-6",
    title: "I Want To Build A Life With You",
    recipient: "partner",
    occasion: "proposal",
    tone: "emotional",
    length: "long",
    content: `My Love,

I want to build a life with you.

I want to build a home filled with laughter. I want to build a family rooted in love. I want to build a future full of hope.

I want to be the person you turn to in good times and bad. I want to be your partner in every adventure, your comfort in every challenge, your love in every moment.

I cannot build this life without you. You are the most essential part of every dream I have.

So I am asking you, with all my heart:

Will you build this life with me? Will you marry me?

Yours, ready to build,
[Your Name]`,
  },
  {
    id: "prop-7",
    title: "My Heart Is Asking Yours",
    recipient: "partner",
    occasion: "proposal",
    tone: "romantic",
    length: "medium",
    content: `My Love,

My heart is asking yours a question.

Will you marry me?

It is a simple question with a profound answer. Because your answer will determine the rest of my life.

I am hoping, with every fiber of my being, that your answer is yes.

Because I want to spend the rest of my life making you happy. I want to love you, support you, and cherish you for as long as I live.

Please say yes.

Yours, heart in hand,
[Your Name]`,
  },
  {
    id: "prop-8",
    title: "Every Love Story Leads To This Moment",
    recipient: "partner",
    occasion: "proposal",
    tone: "romantic",
    length: "long",
    content: `My Love,

Every love story has a pivotal moment. The moment when everything changes. The moment when two people decide to become one.

This is our moment.

Our love story has been my favorite story to live. Every chapter has been more beautiful than the last. But the best chapter is yet to come — the chapter where we become husband and wife.

I am ready for that chapter. I am ready to spend the rest of my life writing it with you.

Will you marry me?

Yours, ready for our next chapter,
[Your Name]`,
  },
  {
    id: "prop-9",
    title: "I Choose You, Today And Forever",
    recipient: "partner",
    occasion: "proposal",
    tone: "emotional",
    length: "long",
    content: `My Love,

I choose you.

I choose you today, and I will choose you forever.

I choose your smile, your laugh, your voice. I choose your kindness, your strength, your heart.

I choose the life we will build together. I choose the future we will share. I choose the love that will carry us through everything.

Now I am asking you to choose me too.

Will you marry me?

Yours, choosing you,
[Your Name]`,
  },
  {
    id: "prop-10",
    title: "The Answer To Every Question Is You",
    recipient: "partner",
    occasion: "proposal",
    tone: "romantic",
    length: "long",
    content: `My Love,

The answer to every question is you.

What makes me happy? You.

What do I look forward to? You.

What do I want for my future? You.

Who do I want to spend my life with? You.

So now I have one more question, and I am hoping the answer is yes.

Will you marry me?

Yours, with all my love,
[Your Name]`,
  },
];

// ──────────────────────────────────────────────────
// EXPORT: Category data map
// ──────────────────────────────────────────────────

export const loveLettersByCategory: Record<string, CategoryData> = {
  "love-letters-for-girlfriend": {
    slug: "love-letters-for-girlfriend",
    title: "Love Letters For Girlfriend",
    description: "Romantic love letters for girlfriend that will make her fall in love with you all over again. Perfect for every occasion.",
    h1: "Romantic Love Letters For Girlfriend",
    intro: `Writing a love letter is one of the most romantic gestures you can make for your girlfriend. In a world of texts and DMs, a handwritten love letter stands out as a timeless expression of your feelings. Whether you want to tell her how much she means to you, apologize after a fight, or simply remind her why you fell in love with her, these love letters for girlfriend will help you express what is in your heart. Each letter is crafted to capture different emotions and occasions. Choose the one that speaks to your heart, add your personal touch, and watch her eyes light up when she reads your words. These letters are written with genuine emotion and storytelling that resonates deeply.`,
    letters: girlfriendLetters,
    relatedCategories: [
      { title: "Romantic Love Letters", href: "/love-letters/romantic-love-letters" },
      { title: "Good Morning Love Letters", href: "/love-letters/good-morning-love-letters" },
      { title: "Missing You Letters", href: "/love-letters/missing-you-love-letters" },
      { title: "Anniversary Letters", href: "/love-letters/anniversary-love-letters" },
      { title: "Long Love Letters", href: "/love-letters/long-love-letters" },
      { title: "Deep Love Letters", href: "/love-letters/deep-love-letters" },
    ],
    faq: [
      { question: "How do I write a romantic love letter for my girlfriend?", answer: "Start by choosing a quiet moment to reflect on your feelings. Be genuine and speak from the heart. Mention specific memories, qualities you love about her, and how she makes you feel. Use one of our templates as a starting point and personalize it with your own experiences and emotions. The most important thing is authenticity — she will treasure words that come from your heart." },
      { question: "What should I include in a love letter for my girlfriend?", answer: "Include a warm greeting, specific reasons why you love her, a favorite memory together, what she means to your life, and your hopes for your future together. End with a loving closing and your signature. Adding a small detail like a date or a special inside joke makes it even more personal and meaningful." },
      { question: "How long should a love letter to my girlfriend be?", answer: "There is no strict rule, but a good love letter is typically 300-500 words. It should be long enough to express your feelings genuinely but concise enough to keep her engaged. The most important thing is that it comes from the heart. Our letters range from short and sweet to long and detailed, giving you options for any occasion." },
      { question: "Should I write my love letter by hand or type it?", answer: "Handwritten letters feel more personal and romantic, but typing is fine too. If you have good handwriting, a handwritten letter on quality paper adds a special touch. If you are typing, consider printing it on nice paper or sending it as a thoughtful email. The effort you put into presentation shows how much you care." },
      { question: "When is the best time to give my girlfriend a love letter?", answer: "Any time is a good time for a love letter! Surprise her on a regular day, give it on a special occasion like her birthday or your anniversary, or leave it somewhere she will find it unexpectedly like in her bag or on her pillow. Spontaneous love letters often have the most impact because they show you were thinking of her." },
      { question: "Can I use these love letters for my wife too?", answer: "Absolutely! While these letters are tailored for girlfriends, the sentiments expressed are universal. For a more marriage-focused tone, check out our love letters for wife category which includes letters specifically written for the depth and commitment of marriage." },
      { question: "How can I make my love letter more personal?", answer: "Add specific details about your relationship — your first date, an inside joke, a special memory only the two of you share. Reference experiences you have had together and qualities you uniquely love about her. The more specific and personal, the more powerful your letter will be." },
      { question: "What if I am not good with words?", answer: "That is exactly why these templates exist! Use them as a starting point. Add your own memories, inside jokes, and personal details. The most important thing is sincerity — it does not have to be perfect, it just has to be from the heart. Your girlfriend will love the effort and thought you put into it." },
    ],
  },

  "love-letters-for-boyfriend": {
    slug: "love-letters-for-boyfriend",
    title: "Love Letters For Boyfriend",
    description: "Heartfelt love letters for boyfriend that will make him feel appreciated, loved, and cherished. Perfect for every occasion.",
    h1: "Heartfelt Love Letters For Boyfriend",
    intro: `Writing a love letter to your boyfriend is a beautiful way to express your deepest feelings and make him feel truly special. In a world where men do not always hear how much they are loved and appreciated, your words can mean more than you realize. These love letters for boyfriend cover every emotion and occasion — from romantic declarations to grateful appreciation, from missing him to celebrating your love. Each one is designed to help you say what is in your heart with authenticity and emotional depth that will resonate with him on a profound level.`,
    letters: boyfriendLetters,
    relatedCategories: [
      { title: "Romantic Love Letters", href: "/love-letters/romantic-love-letters" },
      { title: "Good Morning Love Letters", href: "/love-letters/good-morning-love-letters" },
      { title: "Missing You Letters", href: "/love-letters/missing-you-love-letters" },
      { title: "Anniversary Letters", href: "/love-letters/anniversary-love-letters" },
      { title: "Long Love Letters", href: "/love-letters/long-love-letters" },
      { title: "Deep Love Letters", href: "/love-letters/deep-love-letters" },
    ],
    faq: [
      { question: "How do I write a meaningful love letter for my boyfriend?", answer: "Be authentic and specific. Mention the little things he does that you appreciate, qualities you admire in him, and how he makes you feel. Men often do not receive enough verbal appreciation, so your words will have a powerful impact. Focus on his character, his strength, and the ways he makes your life better." },
      { question: "Will my boyfriend appreciate a love letter?", answer: "Absolutely! Everyone loves to feel appreciated and valued. A love letter shows effort, thoughtfulness, and vulnerability — qualities that deepen any relationship. Your boyfriend will treasure your words and likely keep the letter for years to come." },
      { question: "What if I am not good with words?", answer: "That is exactly why these templates exist! Use them as a starting point. Add your own memories, inside jokes, and personal details. The most important thing is sincerity — it does not have to be perfect, it just has to be from the heart." },
      { question: "Should I surprise him with the letter or give it on a special occasion?", answer: "Both work wonderfully! A surprise love letter on an ordinary day can be incredibly romantic. But giving one on a special occasion like his birthday, your anniversary, or Valentine's Day is also beautiful. Consider leaving it somewhere he will find unexpectedly." },
      { question: "How can I make my letter more personal for him?", answer: "Reference specific memories you share, inside jokes, qualities you uniquely admire in him, and the ways he has positively impacted your life. Mention his strengths, his dreams, and the future you envision together. Personal details make the letter uniquely yours." },
      { question: "Can I use these letters for my husband?", answer: "Yes! While these are written with boyfriends in mind, the sentiments translate beautifully to marriage. For more marriage-specific content, check out our love letters for husband category." },
      { question: "How often should I write love letters to my boyfriend?", answer: "There is no set frequency. Write when you feel inspired. Some couples exchange letters weekly, while others reserve them for special occasions. The key is sincerity over frequency." },
      { question: "What if I want to write a shorter message?", answer: "Our short love letters category has perfectly concise options. A short, sweet note can be just as powerful as a long letter when it comes from the heart." },
    ],
  },

  "love-letters-for-wife": {
    slug: "love-letters-for-wife",
    title: "Love Letters For Wife",
    description: "Deeply romantic love letters for wife that celebrate your marriage and remind her why she chose you. Perfect for anniversaries and everyday romance.",
    h1: "Romantic Love Letters For Wife",
    intro: `Your wife is your partner for life, the woman who has chosen to walk beside you through every season. A love letter for your wife is more than just words — it is a reaffirmation of your commitment, a celebration of your journey, and a reminder of the love that brought you together. These letters are crafted to honor the depth and beauty of marriage. From anniversary reflections to spontaneous declarations of love, each letter captures the unique bond you share with your wife. Express your gratitude, your admiration, and your unwavering love with words that speak directly to her heart.`,
    letters: wifeLetters,
    relatedCategories: [
      { title: "Love Letters For Husband", href: "/love-letters/love-letters-for-husband" },
      { title: "Anniversary Love Letters", href: "/love-letters/anniversary-love-letters" },
      { title: "Romantic Love Letters", href: "/love-letters/romantic-love-letters" },
      { title: "Long Love Letters", href: "/love-letters/long-love-letters" },
      { title: "Deep Love Letters", href: "/love-letters/deep-love-letters" },
      { title: "Birthday Love Letters", href: "/love-letters/birthday-love-letters" },
    ],
    faq: [
      { question: "How do I write a romantic love letter for my wife?", answer: "Start with a heartfelt greeting and express your gratitude for her. Reflect on your journey together, mention specific memories, and share what you admire about her as a wife and partner. End with your hopes for your future together and reaffirm your commitment." },
      { question: "What makes a love letter for a wife different?", answer: "A letter to a wife should acknowledge the depth of marriage — the shared history, the challenges overcome, the growth together. It should reflect the maturity of a long-term commitment while keeping the romance alive." },
      { question: "When should I give my wife a love letter?", answer: "Anniversaries are perfect, but surprise letters on ordinary days can be incredibly powerful. Leave it on her pillow, in her purse, or send it to her work. Spontaneous romance keeps the spark alive." },
      { question: "How long should a love letter to my wife be?", answer: "Our letters range from 500-700 words, giving you enough depth to express your feelings fully. Write until you have said everything your heart wants to express." },
      { question: "Can I use these letters for special occasions?", answer: "Yes! We have letters tailored for anniversaries, birthdays, Valentine's Day, and everyday romance. Choose the one that fits your occasion or mood." },
      { question: "How can I make my letter more meaningful for my wife?", answer: "Include specific memories only the two of you share, acknowledge the challenges you have overcome together, and express gratitude for her role in your life. Mention her strengths as a wife, mother, and partner." },
      { question: "Should I read the letter aloud?", answer: "Reading it aloud adds emotional impact and creates a shared romantic moment. However, letting her read it privately allows her to absorb your words at her own pace. Choose what feels most natural." },
      { question: "What paper should I use?", answer: "High-quality stationery or handmade paper adds a luxurious touch. Choose something that reflects the importance of your words." },
    ],
  },

  "love-letters-for-husband": {
    slug: "love-letters-for-husband",
    title: "Love Letters For Husband",
    description: "Heartfelt love letters for husband that honor his role in your life and express your deepest appreciation and love.",
    h1: "Heartfelt Love Letters For Husband",
    intro: `Your husband is your rock, your partner, and your greatest love. Writing a love letter to your husband is a powerful way to honor the man he is and the life you have built together. These letters are designed to express gratitude for his strength, appreciation for his sacrifices, and admiration for the man he is. From celebrating his role as a provider to expressing your love for him as your best friend, each letter captures the unique beauty of your marital bond. Let your words remind him why you chose him and why you continue to choose him every single day.`,
    letters: husbandLetters,
    relatedCategories: [
      { title: "Love Letters For Wife", href: "/love-letters/love-letters-for-wife" },
      { title: "Anniversary Love Letters", href: "/love-letters/anniversary-love-letters" },
      { title: "Romantic Love Letters", href: "/love-letters/romantic-love-letters" },
      { title: "Long Love Letters", href: "/love-letters/long-love-letters" },
      { title: "Deep Love Letters", href: "/love-letters/deep-love-letters" },
      { title: "Birthday Love Letters", href: "/love-letters/birthday-love-letters" },
    ],
    faq: [
      { question: "How do I write a meaningful love letter for my husband?", answer: "Focus on his character, his strengths, and the ways he provides for your family. Mention specific moments when you felt proud of him, grateful for him, or deeply in love with him. Men thrive on appreciation and respect." },
      { question: "Will my husband appreciate a love letter?", answer: "Absolutely. Men often receive less verbal affirmation than women, so a heartfelt letter can have an enormous impact. He will treasure your words." },
      { question: "What should I include in a love letter to my husband?", answer: "Include what you admire about him, memories that made you fall deeper in love, appreciation for his hard work and sacrifices, and your hopes for your future together." },
      { question: "Can I use these for my boyfriend too?", answer: "While tailored for husbands, many of these letters work beautifully for serious relationships. For dating-specific options, see our love letters for boyfriend category." },
      { question: "How often should I write to my husband?", answer: "Write when you feel inspired. Birthday, anniversary, and Father's Day are natural occasions, but surprise letters can be even more meaningful." },
      { question: "How can I make my letter more personal?", answer: "Reference his specific qualities, the way he supports your family, inside jokes, and private memories only you share. Personal details make the letter uniquely yours." },
      { question: "Should I write by hand or type?", answer: "Handwritten letters feel more personal. Use quality paper and take your time to make it beautiful." },
      { question: "What if I am emotional while writing?", answer: "Let the emotion flow. Tears on the paper are a testament to the depth of your love. Your authenticity will make the letter more powerful." },
    ],
  },

  "long-love-letters": {
    slug: "long-love-letters",
    title: "Long Love Letters",
    description: "Deep, emotional, and beautifully written long love letters that pour out your heart in the most romantic way possible.",
    h1: "Long Love Letters That Speak From The Heart",
    intro: `Sometimes a few sentences are not enough to express the depth of your love. Long love letters allow you to pour out your heart completely, exploring every emotion, every memory, and every hope for your future together. These long-form love letters are for those moments when you have so much to say that only pages can contain your feelings. Each letter is a journey — through memories, through emotions, through the beautiful complexity of your love. They are perfect for anniversaries, proposals, or those quiet moments when you want to remind your partner just how deeply you love them. Immerse yourself in the luxury of unhurried, passionate expression.`,
    letters: longLoveLetters,
    relatedCategories: [
      { title: "Short Love Letters", href: "/love-letters/short-love-letters" },
      { title: "Romantic Love Letters", href: "/love-letters/romantic-love-letters" },
      { title: "Deep Love Letters", href: "/love-letters/deep-love-letters" },
      { title: "Anniversary Letters", href: "/love-letters/anniversary-love-letters" },
      { title: "Proposal Love Letters", href: "/love-letters/proposal-love-letters" },
    ],
    faq: [
      { question: "How long should a long love letter be?", answer: "A long love letter can be anywhere from 500 to 2000+ words. The length should be determined by what you need to say — do not add fluff, but do not cut yourself short either. Write until you have said everything your heart wants to express." },
      { question: "When should I write a long love letter?", answer: "Long love letters are perfect for milestones like anniversaries, engagements, or during periods of reflection. They are also wonderful for long-distance relationships where you want to share more of yourself." },
      { question: "How do I structure a long love letter?", answer: "Start with a heartfelt opening, then share specific memories and reasons why you love them. Discuss how they have changed your life, your hopes for the future, and end with a powerful closing. Our templates provide a perfect structure." },
      { question: "Will a long love letter be too much?", answer: "For the right person at the right time, a long love letter is a beautiful gift. If you have a lot to say, say it. Your partner will appreciate the depth of your expression." },
      { question: "Can I combine multiple themes in one letter?", answer: "Absolutely. Long letters give you the space to explore multiple emotions — gratitude, passion, reflection, and hope. Let the letter flow naturally." },
      { question: "How do I keep a long letter engaging?", answer: "Use varied sentence structure, include specific anecdotes, and maintain an emotional arc. Our letters are crafted to keep readers engaged from beginning to end." },
      { question: "Should I write it all at once or over time?", answer: "Writing over several days allows you to add depth and reflection. However, a single inspired sitting can produce something beautifully raw and authentic." },
      { question: "What if I run out of things to say?", answer: "Our templates provide complete letters you can use as-is or customize. If you need more inspiration, reflect on specific memories, qualities you love, and your hopes." },
    ],
  },

  "short-love-letters": {
    slug: "short-love-letters",
    title: "Short Love Letters",
    description: "Sweet and concise love notes that pack a powerful emotional punch. Perfect for quick romantic gestures.",
    h1: "Short Love Letters That Say So Much",
    intro: `Who says love letters have to be long? Sometimes the most powerful messages come in small packages. Short love letters are perfect for unexpected surprises, quick romantic gestures, or those moments when you want to remind your partner of your love without overwhelming them with pages of text. Each of these short love letters is crafted to deliver maximum emotional impact in minimal words. Leave one on their pillow, slip it into their lunch, or send it as a surprise message. These little notes of love can brighten anyone's day and keep the romance alive in the simplest, sweetest way.`,
    letters: shortLoveLetters,
    relatedCategories: [
      { title: "Long Love Letters", href: "/love-letters/long-love-letters" },
      { title: "Good Morning Love Letters", href: "/love-letters/good-morning-love-letters" },
      { title: "Good Night Love Letters", href: "/love-letters/good-night-love-letters" },
      { title: "Romantic Love Letters", href: "/love-letters/romantic-love-letters" },
    ],
    faq: [
      { question: "What makes a short love letter effective?", answer: "Brevity combined with genuine emotion. A short letter should focus on one feeling or message and deliver it with heartfelt sincerity. Quality over quantity." },
      { question: "When should I use a short love letter?", answer: "Short letters are perfect for everyday surprises — leaving on a pillow, slipping into a lunch bag, or sending as a text. They keep the romance alive in small ways." },
      { question: "Can a short letter really convey deep emotions?", answer: "Absolutely. A well-crafted short letter can be just as powerful as a long one. Sometimes a few carefully chosen words can express more than pages of rambling." },
      { question: "How often should I leave short love notes?", answer: "As often as you feel inspired! Daily notes can become a beautiful ritual, while weekly surprises keep the romance fresh without becoming routine." },
      { question: "What should I include in a short love note?", answer: "A warm greeting, one specific thought or feeling, and a loving closing. Keep it simple and genuine." },
      { question: "Can I use these for any recipient?", answer: "Yes! These short letters work for girlfriends, boyfriends, wives, and husbands. Choose the one that matches your relationship." },
      { question: "How do I deliver a short love letter creatively?", answer: "Hide it in their book, stick it on the bathroom mirror, tuck it in their wallet, or send it as a midday text. Creativity adds to the romance." },
      { question: "Are short letters less meaningful than long ones?", answer: "Not at all. A short letter can be just as meaningful when it comes from the heart. Sometimes brevity makes the message more powerful." },
    ],
  },

  "romantic-love-letters": {
    slug: "romantic-love-letters",
    title: "Romantic Love Letters",
    description: "The most romantic love letters ever written. Passionate, poetic, and guaranteed to make your partner's heart melt.",
    h1: "Romantic Love Letters To Sweep Them Off Their Feet",
    intro: `Romance is the language of the heart, and these romantic love letters speak it fluently. Whether you are in the early stages of love or celebrating decades together, these letters will help you express your passion in the most beautiful way. Each letter is crafted to capture the magic of love — the butterflies, the deep connection, the overwhelming feeling of finding your person. From poetic declarations to passionate confessions, these letters are designed to sweep your partner off their feet. Perfect for Valentine's Day, anniversaries, or any day you want to remind your partner how deeply you love them. Let these words be the wings your romance needs to soar.`,
    letters: romanticLetters,
    relatedCategories: [
      { title: "Deep Love Letters", href: "/love-letters/deep-love-letters" },
      { title: "Long Love Letters", href: "/love-letters/long-love-letters" },
      { title: "Love Letters For Girlfriend", href: "/love-letters/love-letters-for-girlfriend" },
      { title: "Love Letters For Boyfriend", href: "/love-letters/love-letters-for-boyfriend" },
      { title: "Valentines Love Letters", href: "/love-letters/valentines-love-letters" },
    ],
    faq: [
      { question: "What makes a love letter romantic?", answer: "A romantic love letter comes from a place of genuine emotion. It is specific, personal, and vulnerable. Use descriptive language, share how your partner makes you feel, and do not be afraid to be poetic. The most romantic letters feel authentic and heartfelt." },
      { question: "Can I use these romantic love letters for any occasion?", answer: "Absolutely! While some are tailored for specific occasions, most work for any time you want to express your love. Choose the one that best matches your feelings." },
      { question: "How can I make a romantic love letter more personal?", answer: "Add specific details about your relationship — your first date, inside jokes, special memories, or qualities you uniquely love about your partner. The more personal, the more romantic it becomes." },
      { question: "What is the best way to deliver a romantic letter?", answer: "Hand deliver it for a personal touch, leave it somewhere they will find it, or mail it for a old-fashioned surprise. Candlelit reading adds extra romance." },
      { question: "Should I include poetry?", answer: "If poetry comes naturally, it can add a beautiful layer. Our letters use poetic language throughout, so you can use them as-is." },
      { question: "How do I overcome shyness about writing romantically?", answer: "Start with our templates and personalize them. Remember that expressing vulnerability is a sign of strength. Your partner will appreciate your openness." },
      { question: "Can romantic letters be too much?", answer: "They are only too much if they feel insincere. When the words come from genuine emotion, there is no such thing as too romantic." },
      { question: "How often should I write romantic letters?", answer: "Write when you feel inspired. Special occasions are natural times, but unexpected romantic letters can be the most memorable." },
    ],
  },

  "deep-love-letters": {
    slug: "deep-love-letters",
    title: "Deep Love Letters",
    description: "Profound emotional letters that explore the depths of your love with philosophical insight and heartfelt vulnerability.",
    h1: "Deep Love Letters For Soulful Connection",
    intro: `Love has depths that most words cannot reach. Deep love letters are for those who want to explore the philosophical, spiritual, and emotional dimensions of their relationship. These letters go beyond surface-level romance to examine the very nature of your connection. They reflect on trust, vulnerability, transformation, and the eternal quality of true love. Written with introspection and emotional intelligence, each letter invites your partner into a deeper understanding of your bond. Perfect for couples who value meaningful conversation and soul-level connection. These letters are not just read — they are experienced, felt, and remembered.`,
    letters: deepLoveLetters,
    relatedCategories: [
      { title: "Romantic Love Letters", href: "/love-letters/romantic-love-letters" },
      { title: "Long Love Letters", href: "/love-letters/long-love-letters" },
      { title: "Anniversary Love Letters", href: "/love-letters/anniversary-love-letters" },
      { title: "Proposal Love Letters", href: "/love-letters/proposal-love-letters" },
      { title: "First Love Letter", href: "/love-letters/first-love-letter" },
    ],
    faq: [
      { question: "What makes a love letter deep?", answer: "Deep love letters explore the philosophical and emotional dimensions of love. They reflect on trust, transformation, vulnerability, and the nature of your connection. They go beyond surface feelings to examine the soul of your relationship." },
      { question: "Who are deep love letters for?", answer: "They are perfect for couples who value intellectual and emotional intimacy. If you and your partner enjoy meaningful conversations about life and love, these letters will resonate deeply." },
      { question: "Can I use these letters for any stage of relationship?", answer: "Deep letters work best in established relationships where there is already a foundation of trust and understanding. They can be powerful in any committed relationship." },
      { question: "How do I deliver a deep love letter?", answer: "Give your partner time and space to absorb the words. These letters are meant to be savored, not rushed. Consider a quiet evening where you can discuss the themes afterward." },
      { question: "Will my partner understand the philosophical themes?", answer: "Our letters balance depth with accessibility. They use beautiful language and relatable metaphors to explore complex ideas. Any loving partner will appreciate the sentiment." },
      { question: "How are deep letters different from romantic letters?", answer: "Romantic letters focus on passion and affection, while deep letters explore meaning, transformation, and the nature of your bond. Both are valuable for different emotional needs." },
      { question: "Can I write my own deep letter?", answer: "Absolutely. Use our templates as inspiration and add your own philosophical reflections about your unique relationship." },
      { question: "How often should I write deep love letters?", answer: "Deep letters are special — reserve them for moments of reflection, milestones, or when you feel inspired to explore your feelings more profoundly." },
    ],
  },

  "good-morning-love-letters": {
    slug: "good-morning-love-letters",
    title: "Good Morning Love Letters",
    description: "Start your partner's day with love. Beautiful good morning love letters that fill their heart with warmth and joy.",
    h1: "Good Morning Love Letters To Brighten Their Day",
    intro: `There is something magical about waking up to a love letter. It sets the tone for the entire day, filling your partner's heart with warmth and reminding them that they are loved before the world even gets a chance to demand their attention. These good morning love letters are designed to be the first thing your partner reads when they wake up. Short, sweet, and full of love — they are the perfect way to start the day together, even when you are apart. Each letter is crafted to bring a smile, a warmth, and a reminder that they are the first thought on your mind every morning.`,
    letters: goodMorningLetters,
    relatedCategories: [
      { title: "Good Night Love Letters", href: "/love-letters/good-night-love-letters" },
      { title: "Romantic Love Letters", href: "/love-letters/romantic-love-letters" },
      { title: "Missing You Letters", href: "/love-letters/missing-you-love-letters" },
      { title: "Short Love Letters", href: "/love-letters/short-love-letters" },
    ],
    faq: [
      { question: "Should I send a good morning love letter every day?", answer: "While a daily love letter is lovely, it is more meaningful when it comes from genuine feeling rather than routine. Send them when you feel inspired — but a good morning text or note can be a wonderful daily habit too!" },
      { question: "How do I surprise my partner with a good morning love letter?", answer: "Leave it on their pillow, slip it into their work bag, stick it on the bathroom mirror, or send it as an early morning message. For long-distance relationships, schedule an email or message to arrive when they wake up." },
      { question: "Are good morning love letters only for romantic partners?", answer: "While these are written for romantic partners, good morning notes are wonderful for anyone you love! Feel free to adapt them for your spouse, fiancé, or significant other." },
      { question: "How long should a good morning letter be?", answer: "Short and sweet is best for morning letters. Our medium-length letters are perfect — enough to express love but brief enough to read before starting the day." },
      { question: "Can I combine good morning with other themes?", answer: "Yes! Our letters occasionally blend morning greetings with missing you, romantic, or appreciation themes for a richer message." },
      { question: "What if we live together?", answer: "Living together makes morning letters even more special. Leave one on the coffee maker, by their toothbrush, or under their phone." },
      { question: "Should I use these for long-distance relationships?", answer: "Absolutely! Sending a morning letter can bridge the distance and make your partner feel connected to you from the start of their day." },
      { question: "Can I make the letter more playful?", answer: "Yes! Our playful tone options are perfect for lighthearted morning greetings. Add humor and inside jokes to make it uniquely yours." },
    ],
  },

  "good-night-love-letters": {
    slug: "good-night-love-letters",
    title: "Good Night Love Letters",
    description: "Sweet dreams messages to end their day with love, comfort, and the warmth of your affection.",
    h1: "Good Night Love Letters For Sweet Dreams",
    intro: `Ending the day with thoughts of love is one of the most comforting feelings in the world. Good night love letters are a beautiful way to send your partner to sleep with a heart full of love and a mind at peace. These letters are designed to be the last thing your partner reads before closing their eyes, wrapping them in warmth and affection as they drift off to dream. Whether you are together or apart, these letters create a sense of closeness and connection that transcends physical distance. Let your words be the lullaby that carries them into peaceful, love-filled dreams.`,
    letters: goodNightLetters,
    relatedCategories: [
      { title: "Good Morning Love Letters", href: "/love-letters/good-morning-love-letters" },
      { title: "Missing You Letters", href: "/love-letters/missing-you-love-letters" },
      { title: "Romantic Love Letters", href: "/love-letters/romantic-love-letters" },
      { title: "Long Distance Love Letters", href: "/love-letters/long-distance-love-letters" },
    ],
    faq: [
      { question: "How do I deliver a good night love letter?", answer: "Leave it on their pillow, send it as a message before bed, or read it to them over the phone for long-distance relationships. The key is timing — right before sleep." },
      { question: "What should I include in a good night letter?", answer: "Express your love, reflect on the day, release any stresses, and send wishes for peaceful sleep and sweet dreams. End with a loving closing." },
      { question: "Can good night letters help with long distance?", answer: "Absolutely! They are a wonderful way to feel connected before sleep, bridging the distance with words of love and comfort." },
      { question: "How long should a good night letter be?", answer: "Medium length is perfect — enough to express love and comfort, but not so long that it keeps them awake. Our letters are designed for bedtime reading." },
      { question: "Should I write different letters for different moods?", answer: "Yes! We offer tender, romantic, and grateful variations so you can choose the tone that matches the evening." },
      { question: "Can I use these for my children too?", answer: "While written for romantic partners, the loving sentiment can be adapted for children. The core message of love and comfort is universal." },
      { question: "What if we are in different time zones?", answer: "Schedule your letter to arrive at their bedtime. This shows thoughtfulness and helps them feel connected to you across time zones." },
      { question: "How do good night letters strengthen relationships?", answer: "They create a ritual of connection, end the day on a positive note, and reinforce your love before sleep — the last thing on their mind." },
    ],
  },

  "missing-you-love-letters": {
    slug: "missing-you-love-letters",
    title: "Missing You Love Letters",
    description: "Heartfelt missing you letters that beautifully express how much you miss your partner and long to be with them.",
    h1: "Missing You Love Letters From The Heart",
    intro: `Distance may keep you apart, but it can never diminish your love. Missing you letters are a powerful way to bridge the gap, letting your partner know that they are in your thoughts and heart every moment you are apart. These letters capture the ache of separation while celebrating the strength of your love. Whether you are in a long-distance relationship, apart for work, or temporarily separated for any reason, these words will help your partner feel your love across any distance. They acknowledge the pain of being apart while focusing on the hope of reunion and the beauty of your connection.`,
    letters: missingYouLetters,
    relatedCategories: [
      { title: "Long Distance Love Letters", href: "/love-letters/long-distance-love-letters" },
      { title: "Good Morning Love Letters", href: "/love-letters/good-morning-love-letters" },
      { title: "Good Night Love Letters", href: "/love-letters/good-night-love-letters" },
      { title: "Apology Love Letters", href: "/love-letters/apology-love-letters" },
      { title: "Romantic Love Letters", href: "/love-letters/romantic-love-letters" },
    ],
    faq: [
      { question: "How do I write a missing you letter without sounding sad?", answer: "Acknowledge the sadness of missing them, but focus on the positive — how much they mean to you, the memories you cherish, and your excitement for your reunion. Balance honesty with hope." },
      { question: "What should I include in a missing you letter?", answer: "Share what you miss about them specifically, include a fond memory, express your hope for seeing them soon, and remind them that your love grows stronger despite the distance." },
      { question: "How can I make a long-distance partner feel closer with a letter?", answer: "Be specific about what you will do when you are together again. Share your daily thoughts so they feel included in your life. Use vivid, sensory language." },
      { question: "How often should I send missing you letters?", answer: "Send them when the feeling strikes. Weekly letters can create a beautiful rhythm, but even occasional heartfelt letters have powerful impact." },
      { question: "Can missing you letters help with relationship anxiety?", answer: "Yes. They reassure your partner of your love and commitment, which can ease anxiety about the distance." },
      { question: "Should I focus on the pain or the hope?", answer: "Balance both. Acknowledge the difficulty but always circle back to hope and the strength of your love." },
      { question: "How do I end a missing you letter?", answer: "End with hope — looking forward to your reunion, reaffirming your love, and counting down the days." },
      { question: "Can I send missing you letters in a long-distance relationship daily?", answer: "While daily letters are wonderful, quality matters more than quantity. Write when you have something genuine to express." },
    ],
  },

  "apology-love-letters": {
    slug: "apology-love-letters",
    title: "Apology Love Letters",
    description: "Heartfelt apology letters to help you express remorse, ask for forgiveness, and rebuild trust in your relationship.",
    h1: "Apology Love Letters To Heal Your Relationship",
    intro: `Every relationship has difficult moments. What matters is not the absence of conflict, but the willingness to apologize sincerely and make things right. Apology love letters are a powerful tool for expressing genuine remorse, taking responsibility, and beginning the process of healing. These letters are crafted to help you communicate your regret with honesty and vulnerability. They acknowledge the pain you have caused while expressing your commitment to growth and change. Whether you need to apologize for a small mistake or a significant betrayal, these letters provide the words to start the conversation and rebuild the trust that has been damaged.`,
    letters: apologyLetters,
    relatedCategories: [
      { title: "Missing You Letters", href: "/love-letters/missing-you-love-letters" },
      { title: "Romantic Love Letters", href: "/love-letters/romantic-love-letters" },
      { title: "Love Letters For Girlfriend", href: "/love-letters/love-letters-for-girlfriend" },
      { title: "Love Letters For Boyfriend", href: "/love-letters/love-letters-for-boyfriend" },
      { title: "Deep Love Letters", href: "/love-letters/deep-love-letters" },
    ],
    faq: [
      { question: "How do I write a sincere apology letter?", answer: "Take full responsibility without excuses. Acknowledge the specific pain you caused, express genuine remorse, and explain how you plan to change. Do not minimize their feelings or shift blame." },
      { question: "What if my partner is still angry?", answer: "Give them space to process their emotions. Your letter is a starting point, not a solution. Let them know you are willing to wait and work through their timeline." },
      { question: "How long should an apology letter be?", answer: "Long enough to fully express your remorse and commitment to change, but concise enough to be clear. Our letters range from medium to long, giving you options." },
      { question: "Should I apologize in person or in writing?", answer: "Writing allows you to choose your words carefully and gives your partner time to process. A written apology followed by a conversation can be very effective." },
      { question: "What if I have apologized before?", answer: "If past apologies were not followed by change, acknowledge this pattern. Express your understanding of why trust is difficult and commit to concrete changes." },
      { question: "How do I rebuild trust after apologizing?", answer: "Trust is rebuilt through consistent actions over time. Follow through on your commitments, be patient, and continue to communicate openly." },
      { question: "Should I ask for forgiveness in the letter?", answer: "Yes, but without expectation. Forgiveness is a gift they may or may not be ready to give. Express your hope for it without demanding it." },
      { question: "Can an apology letter make things worse?", answer: "Only if it is insincere or deflective. A genuine, accountable apology that respects their feelings will not make things worse." },
    ],
  },

  "anniversary-love-letters": {
    slug: "anniversary-love-letters",
    title: "Anniversary Love Letters",
    description: "Beautiful anniversary love letters to celebrate your love and remind your partner how much they mean to you.",
    h1: "Anniversary Love Letters To Celebrate Your Journey",
    intro: `Anniversaries are a celebration of love, commitment, and the beautiful journey you have shared together. An anniversary love letter is the perfect way to reflect on your time together and express your hopes for the future. These letters capture the gratitude, joy, and deep love that comes with sharing your life with someone special. Whether it is your first anniversary or your fiftieth, these words will help you express just how much your partner means to you. Each letter honors the unique path you have walked together and looks forward to the many more steps ahead.`,
    letters: anniversaryLetters,
    relatedCategories: [
      { title: "Birthday Love Letters", href: "/love-letters/birthday-love-letters" },
      { title: "Romantic Love Letters", href: "/love-letters/romantic-love-letters" },
      { title: "Long Love Letters", href: "/love-letters/long-love-letters" },
      { title: "Proposal Love Letters", href: "/love-letters/proposal-love-letters" },
      { title: "Valentines Love Letters", href: "/love-letters/valentines-love-letters" },
    ],
    faq: [
      { question: "What should I write in an anniversary love letter?", answer: "Start by expressing your love and gratitude. Reflect on your journey together — memorable moments, challenges overcome, and how you have grown together. Mention specific qualities you love and share your hopes for the future." },
      { question: "How can I make my anniversary letter special?", answer: "Include specific memories from your time together — inside jokes, adventures, moments that defined your relationship. Mention how your love has grown. A handwritten letter on quality paper adds a beautiful personal touch." },
      { question: "Should I read the letter aloud or let them read it?", answer: "Both are beautiful! Reading aloud adds emotional impact and creates a shared romantic moment. Letting them read privately allows them to absorb your words at their own pace." },
      { question: "What if I am not good with words?", answer: "Use our templates as a starting point. Add your own memories and feelings. The sincerity matters more than poetic perfection." },
      { question: "How long should an anniversary letter be?", answer: "Our letters range from medium to long, giving you options. Choose the length that matches the depth of what you want to express." },
      { question: "Can I use an anniversary letter for any year?", answer: "Yes! Our letters are written to be timeless. Whether it is year one or year fifty, the sentiments of love and gratitude are always appropriate." },
      { question: "Should I include gifts with the letter?", answer: "A letter is already a beautiful gift. If you want to add a small token, choose something meaningful that complements your words." },
      { question: "How do I store anniversary letters?", answer: "Keep them in a special box or scrapbook. Over the years, you will build a treasured collection of your love story." },
    ],
  },

  "birthday-love-letters": {
    slug: "birthday-love-letters",
    title: "Birthday Love Letters",
    description: "Heartfelt birthday love messages that make your partner feel celebrated, loved, and appreciated on their special day.",
    h1: "Birthday Love Letters For A Special Celebration",
    intro: `A birthday is more than just a date on the calendar — it is a celebration of someone's existence, their journey, and the joy they bring to the world. A birthday love letter is a beautiful way to make your partner feel truly special on their day. These letters go beyond simple birthday wishes to express genuine gratitude for their life and the impact they have had on yours. From heartfelt reflections on their importance to joyful celebrations of another year together, each letter is crafted to make your partner feel cherished, valued, and loved on their birthday and always.`,
    letters: birthdayLetters,
    relatedCategories: [
      { title: "Anniversary Love Letters", href: "/love-letters/anniversary-love-letters" },
      { title: "Romantic Love Letters", href: "/love-letters/romantic-love-letters" },
      { title: "Valentines Love Letters", href: "/love-letters/valentines-love-letters" },
      { title: "Love Letters For Wife", href: "/love-letters/love-letters-for-wife" },
      { title: "Love Letters For Husband", href: "/love-letters/love-letters-for-husband" },
    ],
    faq: [
      { question: "What should I write in a birthday love letter?", answer: "Express your gratitude for their existence, celebrate the person they are, share favorite memories, and wish them joy for the year ahead. Make it personal and heartfelt." },
      { question: "How is a birthday letter different from a card?", answer: "A letter is more personal and detailed than a card. It allows you to express deeper emotions and share specific memories and hopes." },
      { question: "Should I give the letter with a gift?", answer: "The letter itself is a gift from the heart. If you give a physical gift, the letter adds a meaningful personal touch to it." },
      { question: "Can I use these letters for any age birthday?", answer: "Yes! Our letters focus on celebrating the person, not the number. They work for any birthday at any age." },
      { question: "How long should a birthday letter be?", answer: "Our letters range from medium to long. Choose based on how much you want to express about your partner and your relationship." },
      { question: "Should I mention their age?", answer: "Only if you are celebrating it positively. Our letters focus on celebrating the person, not the number of years." },
      { question: "Can I write a birthday letter for a new relationship?", answer: "Yes. Choose a letter that matches the depth of your relationship. Our collection includes options for every stage." },
      { question: "How do I make it extra special?", answer: "Add a specific memory from the past year, mention a quality you especially admire, and express excitement for the year ahead." },
    ],
  },

  "valentines-love-letters": {
    slug: "valentines-love-letters",
    title: "Valentine's Love Letters",
    description: "Passionate Valentine's Day letters that express your love in the most romantic way possible on the day of love.",
    h1: "Valentines Love Letters For The Day Of Romance",
    intro: `Valentine's Day is the perfect occasion to express your love with grand romantic gestures and heartfelt words. These Valentine's love letters are designed to capture the passion, romance, and deep affection you feel for your partner. Whether you are celebrating your first Valentine's Day together or your fiftieth, these letters will help you express your love in the most beautiful way. From passionate declarations to sweet sentiments, each letter is crafted to make this Valentine's Day unforgettable. Let your words be the most memorable gift you give this year.`,
    letters: valentinesLetters,
    relatedCategories: [
      { title: "Romantic Love Letters", href: "/love-letters/romantic-love-letters" },
      { title: "Anniversary Love Letters", href: "/love-letters/anniversary-love-letters" },
      { title: "Proposal Love Letters", href: "/love-letters/proposal-love-letters" },
      { title: "Long Love Letters", href: "/love-letters/long-love-letters" },
      { title: "Deep Love Letters", href: "/love-letters/deep-love-letters" },
    ],
    faq: [
      { question: "What makes a Valentine's letter special?", answer: "A Valentine's letter should celebrate your love with passion and romance. It is the perfect time to be bold in your declarations and generous in your expressions of love." },
      { question: "Should I give the letter with chocolates or flowers?", answer: "A heartfelt letter paired with a classic Valentine's gift is wonderful. But the letter itself is the most meaningful gift you can give." },
      { question: "How long should a Valentine's letter be?", answer: "Our letters range from medium to long, giving you options. Choose one that matches the depth of your feelings." },
      { question: "Can I use these for Galentine's Day?", answer: "While written for romantic partners, the sentiments of love and appreciation can be adapted for friends as well." },
      { question: "What if my partner is not romantic?", answer: "Choose a letter that matches their personality. Our collection includes playful options alongside passionate ones." },
      { question: "Should I write it by hand?", answer: "Handwritten letters feel more personal and romantic. It shows extra effort and thoughtfulness." },
      { question: "Can I use these for proposals on Valentine's Day?", answer: "Yes! Our proposal letters work beautifully for Valentine's Day proposals. Combine them with a ring for the ultimate romantic gesture." },
      { question: "How do I make Valentine's Day extra special with a letter?", answer: "Plan a romantic setting for delivering the letter — a candlelit dinner, a sunset walk, or a quiet moment together." },
    ],
  },

  "long-distance-love-letters": {
    slug: "long-distance-love-letters",
    title: "Long Distance Love Letters",
    description: "Heartfelt long distance love letters that keep the flame burning bright, no matter how many miles separate you.",
    h1: "Long Distance Love Letters For A Love That Knows No Bounds",
    intro: `Long distance relationships take strength, trust, and an extraordinary amount of love. These long distance love letters are written to help you maintain that deep connection, bridge the miles, and remind your partner that distance means so little when someone means so much. Each letter acknowledges the challenge of being apart while celebrating the incredible bond you share. They offer comfort during difficult times, hope for the future, and reassurance that your love is strong enough to overcome any distance. Use them to comfort, encourage, and strengthen your relationship across any miles that separate you.`,
    letters: longDistanceLetters,
    relatedCategories: [
      { title: "Missing You Letters", href: "/love-letters/missing-you-love-letters" },
      { title: "First Love Letter", href: "/love-letters/first-love-letter" },
      { title: "Romantic Love Letters", href: "/love-letters/romantic-love-letters" },
      { title: "Deep Love Letters", href: "/love-letters/deep-love-letters" },
      { title: "Good Night Love Letters", href: "/love-letters/good-night-love-letters" },
    ],
    faq: [
      { question: "How often should I send long distance love letters?", answer: "There is no set frequency — send them when you feel inspired! Weekly letters can create a beautiful rhythm, but even occasional heartfelt letters can have powerful impact." },
      { question: "How do long distance love letters help a relationship?", answer: "They maintain emotional intimacy, provide comfort during difficult times, serve as tangible reminders of your love, and help your partner feel connected even when you cannot be together." },
      { question: "Should I send letters by mail or email?", answer: "Both have charm! Physical letters feel more romantic. Email is faster for frequent communication. A mix of both works wonderfully." },
      { question: "How do I handle the sadness of distance in letters?", answer: "Acknowledge the difficulty but always focus on hope and reunion. Our letters balance honesty about the challenge with optimism about your future together." },
      { question: "What should I include to make them feel closer?", answer: "Share daily details of your life so they feel included. Describe what you will do when you reunite. Use sensory language to bridge the distance." },
      { question: "Can letters replace phone calls?", answer: "Letters complement calls. They offer deeper reflection and can be re-read, while calls provide real-time connection." },
      { question: "How do I end a long distance letter?", answer: "With hope and anticipation. Count down to your next visit, reaffirm your love, and remind them that the distance is temporary." },
      { question: "What if the distance feels unbearable?", answer: "Be honest about your feelings in the letter, but also remind each other why the relationship is worth it. Focus on the future you are building together." },
    ],
  },

  "first-love-letter": {
    slug: "first-love-letter",
    title: "First Love Letter",
    description: "Your first love letter to someone special. Nervous, exciting, and full of possibility.",
    h1: "First Love Letter To Express Your Feelings",
    intro: `Writing your first love letter to someone is both terrifying and thrilling. It is the moment you put your heart on the line, expressing feelings that have been growing inside you. These first love letters are designed to help you take that courageous step. They capture the nervous excitement, the vulnerability, and the hope of new love. Whether you are confessing your feelings for the first time or writing to someone you have been getting to know, these letters provide the perfect words to express what is in your heart. Let your first love letter be the beginning of something beautiful.`,
    letters: firstLoveLetterArray,
    relatedCategories: [
      { title: "Proposal Love Letters", href: "/love-letters/proposal-love-letters" },
      { title: "Romantic Love Letters", href: "/love-letters/romantic-love-letters" },
      { title: "Long Distance Love Letters", href: "/love-letters/long-distance-love-letters" },
      { title: "Short Love Letters", href: "/love-letters/short-love-letters" },
      { title: "Deep Love Letters", href: "/love-letters/deep-love-letters" },
    ],
    faq: [
      { question: "How do I write my first love letter?", answer: "Be honest and vulnerable. Express your feelings simply and directly. You do not need to be poetic — sincerity is more important than perfection. Our templates give you a great starting point." },
      { question: "What if they do not feel the same way?", answer: "Writing the letter is an act of courage regardless of the outcome. At least you will know you were honest about your feelings. Our letters are written with this possibility in mind." },
      { question: "How long should my first love letter be?", answer: "Medium length is ideal — enough to express your feelings without overwhelming them. Save longer, deeper letters for later in the relationship." },
      { question: "Should I deliver it in person?", answer: "If you can, in-person delivery is brave and direct. If you are too nervous, leaving it for them to find is also sweet." },
      { question: "What if I am too shy?", answer: "That is completely normal! Use our templates and take your time. Even writing it down is a huge step forward." },
      { question: "How do I know if the time is right?", answer: "Trust your instincts. If you have been getting to know someone and feel a connection, it is likely the right time to express your feelings." },
      { question: "Can I write a first love letter for a crush?", answer: "Absolutely! That is exactly what these letters are for — expressing feelings to someone you care about but have not yet told." },
      { question: "What if we are already friends?", answer: "Acknowledging feelings for a friend can be intimidating, but it can also be the start of something beautiful. Our letters handle this transition with sensitivity." },
    ],
  },

  "proposal-love-letters": {
    slug: "proposal-love-letters",
    title: "Proposal Love Letters",
    description: "Romantic proposal letters to accompany the most important question you will ever ask.",
    h1: "Proposal Love Letters For The Big Question",
    intro: `A marriage proposal is one of the most significant moments in a relationship. A proposal love letter adds a deeply personal touch to this already momentous occasion, capturing your feelings, your commitment, and your hopes for your future together. These letters are designed to accompany your proposal — whether you read them aloud as you get down on one knee or give them as a keepsake to be treasured forever. Each letter is crafted to express the depth of your love, the certainty of your commitment, and the joy of beginning your forever together. Let your words be as unforgettable as the moment itself.`,
    letters: proposalLetters,
    relatedCategories: [
      { title: "First Love Letter", href: "/love-letters/first-love-letter" },
      { title: "Anniversary Love Letters", href: "/love-letters/anniversary-love-letters" },
      { title: "Romantic Love Letters", href: "/love-letters/romantic-love-letters" },
      { title: "Long Love Letters", href: "/love-letters/long-love-letters" },
      { title: "Valentines Love Letters", href: "/love-letters/valentines-love-letters" },
    ],
    faq: [
      { question: "How do I write a proposal love letter?", answer: "Express the depth of your love, share what your partner means to you, and end with the question. Be sincere, specific, and speak from your heart. Our templates provide beautiful frameworks." },
      { question: "Should I read the letter during the proposal?", answer: "Reading it aloud adds emotional weight and creates a memorable moment. Alternatively, you can give it as a keepsake after asking the question." },
      { question: "How long should a proposal letter be?", answer: "Long enough to express your feelings fully but not so long that it loses impact. Our letters are crafted to be the perfect length for this special moment." },
      { question: "What if I get too emotional to read it?", answer: "That is completely understandable. Have the letter ready and ask a friend to read it, or give it to your partner to read themselves." },
      { question: "Should I include the ring with the letter?", answer: "The letter can lead up to the proposal, with the ring following naturally. Or present the ring first and give the letter as a keepsake." },
      { question: "Can I customize the letter for my specific proposal?", answer: "Absolutely! Add details about your unique love story, how you met, and what makes your relationship special." },
      { question: "Should I keep the proposal a surprise?", answer: "The proposal itself can be a surprise even if they know you are committed. The letter can be part of the surprise." },
      { question: "How do I make the proposal letter unforgettable?", answer: "Include personal details, reference meaningful moments, and speak with genuine emotion. Our letters provide the perfect foundation." },
    ],
  },
};

// ──────────────────────────────────────────────────
// Category list for navigation and sitemap
// ──────────────────────────────────────────────────

export interface CategoryInfo {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  icon: string;
  count: number;
}

export const loveLetterCategories: CategoryInfo[] = [
  { slug: "love-letters-for-girlfriend", title: "Love Letters For Girlfriend", shortTitle: "For Girlfriend", description: "Romantic letters for her", icon: "💕", count: girlfriendLetters.length },
  { slug: "love-letters-for-boyfriend", title: "Love Letters For Boyfriend", shortTitle: "For Boyfriend", description: "Heartfelt letters for him", icon: "💙", count: boyfriendLetters.length },
  { slug: "love-letters-for-wife", title: "Love Letters For Wife", shortTitle: "For Wife", description: "Romantic letters for your wife", icon: "💍", count: wifeLetters.length },
  { slug: "love-letters-for-husband", title: "Love Letters For Husband", shortTitle: "For Husband", description: "Heartfelt letters for your husband", icon: "🤵", count: husbandLetters.length },
  { slug: "long-love-letters", title: "Long Love Letters", shortTitle: "Long Letters", description: "Deep, emotional long letters", icon: "📜", count: longLoveLetters.length },
  { slug: "short-love-letters", title: "Short Love Letters", shortTitle: "Short Letters", description: "Sweet and concise love notes", icon: "💌", count: shortLoveLetters.length },
  { slug: "romantic-love-letters", title: "Romantic Love Letters", shortTitle: "Romantic", description: "Passionate romantic letters", icon: "❤️", count: romanticLetters.length },
  { slug: "deep-love-letters", title: "Deep Love Letters", shortTitle: "Deep", description: "Profound emotional letters", icon: "💗", count: deepLoveLetters.length },
  { slug: "good-morning-love-letters", title: "Good Morning Love Letters", shortTitle: "Good Morning", description: "Start their day with love", icon: "🌅", count: goodMorningLetters.length },
  { slug: "good-night-love-letters", title: "Good Night Love Letters", shortTitle: "Good Night", description: "Sweet dreams messages", icon: "🌙", count: goodNightLetters.length },
  { slug: "missing-you-love-letters", title: "Missing You Love Letters", shortTitle: "Missing You", description: "Letters for when you are apart", icon: "💔", count: missingYouLetters.length },
  { slug: "apology-love-letters", title: "Apology Love Letters", shortTitle: "Apology", description: "Heartfelt apology letters", icon: "🙏", count: apologyLetters.length },
  { slug: "anniversary-love-letters", title: "Anniversary Love Letters", shortTitle: "Anniversary", description: "Celebrate your love journey", icon: "🎉", count: anniversaryLetters.length },
  { slug: "birthday-love-letters", title: "Birthday Love Letters", shortTitle: "Birthday", description: "Birthday love messages", icon: "🎂", count: birthdayLetters.length },
  { slug: "valentines-love-letters", title: "Valentine's Love Letters", shortTitle: "Valentine's", description: "Valentine's Day letters", icon: "🌹", count: valentinesLetters.length },
  { slug: "long-distance-love-letters", title: "Long Distance Love Letters", shortTitle: "Long Distance", description: "Love across the miles", icon: "🌍", count: longDistanceLetters.length },
  { slug: "first-love-letter", title: "First Love Letter", shortTitle: "First", description: "Your first love letter", icon: "💫", count: firstLoveLetterArray.length },
  { slug: "proposal-love-letters", title: "Proposal Love Letters", shortTitle: "Proposal", description: "Letters for the big question", icon: "💎", count: proposalLetters.length },
];

export function getCategoryData(slug: string): CategoryData | null {
  return loveLettersByCategory[slug] || null;
}
