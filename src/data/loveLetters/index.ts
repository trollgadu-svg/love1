import { loveLetterCategoryMeta } from "./categoryMeta";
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
  {
    id: "gf-11",
    title: "Your Smile Is My Favorite View",
    recipient: "girlfriend",
    occasion: "just because",
    tone: "cute",
    length: "short",
    content: `Hi Beautiful,

Do you know what my favorite view is? It is not a sunset over the ocean or the lights of a city at night. It is your smile. That one particular curve of your lips that says you are truly, genuinely happy.

I saw it this morning when you were reading something on your phone. You had no idea I was watching. Your face softened, your eyes lit up, and that smile appeared. It stopped me in my tracks.

I would trade a thousand grand vistas for one glimpse of your smile.

Keep smiling. It is my favorite thing in the world.

Love you,
[Your Name]`,
  },
  {
    id: "gf-12",
    title: "The Notebook You Keep On Your Nightstand",
    recipient: "girlfriend",
    occasion: "storytelling",
    tone: "storytelling",
    length: "long",
    content: `My Curious Girlfriend,

I noticed something today. The notebook on your nightstand is getting fuller. I remember when you bought it — a plain maroon journal with no lines, just empty pages waiting to be filled. You said you wanted a place for random thoughts.

I have never read it. I would never invade that private space. But I find myself curious about what lives in those pages. Are they fragments of poetry? Lists of dreams? Letters you will never send?

Here is what I imagine lives in that notebook:

A description of the first time you saw snow fall.
A sketch of the tree outside your childhood window.
A list of places you want to visit before you turn thirty.
The lyrics to a song that made you cry.
A page where you wrote down everything you love about your mother.
The name of a perfume you want to try.
A recipe your grandmother used to make.
A quote from a book that changed your perspective.
A note about the day we met, written from your perspective.

I will probably never know what is actually in that notebook. And that is okay. But I love that you have a place for your secret thoughts. I love that you are a person who writes things down.

One day, maybe you will let me read it. Or maybe you will bury it in the backyard for someone to find a hundred years from now. Either way, I love that part of you.

You are endlessly fascinating to me.

Yours, always curious,
[Your Name]`,
  },
  {
    id: "gf-13",
    title: "Rainy Sunday Morning With You",
    recipient: "girlfriend",
    occasion: "cozy",
    tone: "dreamy",
    length: "medium",
    content: `My Love,

It is raining outside. The kind of soft, steady rain that blurs the windows and makes the world feel muffled and far away. I am lying in bed listening to it, and I wish you were here.

I imagine us on a morning like this. No alarms. No plans. Just the sound of rain and the warmth of blankets. We would make coffee slowly, taking turns pressing the button on the espresso machine. We would read passages from books out loud to each other. We would fall back asleep halfway through the morning, curled around each other like parentheses.

Rainy Sundays were made for exactly this kind of lazy intimacy. The world outside can wait. The emails can pile up. Right now, there is only the rhythm of raindrops and the steady beat of your heart against my chest.

I hope you are having a cozy day wherever you are.

I love you,
[Your Name]`,
  },
  {
    id: "gf-14",
    title: "The First Time I Saw You Cry",
    recipient: "girlfriend",
    occasion: "memory",
    tone: "emotional",
    length: "medium",
    content: `My Beautiful Girlfriend,

I remember the first time I saw you cry. It was not a dramatic breakup or a tragedy. It was a movie. A dog dies in the first ten minutes, and you were a mess.

But here is the thing — that moment made me fall deeper in love with you.

Not because I enjoy seeing you sad. But because in that moment, I saw how deeply you feel things. You do not protect yourself from emotion. You let it wash over you. You cry at movies. You tear up at weddings of people you barely know. Your heart is so open, so raw, so beautifully alive.

The world will try to harden you. It will try to convince you that vulnerability is weakness. But please never lose your softness. Never stop crying at sad movies. Never stop feeling things so deeply.

Your tears are not a flaw. They are proof that you have a soul that is fully awake.

I love you, soft heart and all.

Yours,
[Your Name]`,
  },
  {
    id: "gf-15",
    title: "Proud Of You Today",
    recipient: "girlfriend",
    occasion: "supportive",
    tone: "supportive",
    length: "medium",
    content: `Hey You,

I just wanted to say that I am so incredibly proud of you.

I know today was hard. I know you were nervous. I know there were moments when you wanted to give up. But you did not. You showed up. You tried. You gave it everything you had.

That is who you are. Even when things are uncertain, you move forward. Even when you are scared, you do not stop.

I see you. I see how hard you work. I see how much you care. I see the late nights and the early mornings and the moments when you push through exhaustion.

You are going to achieve everything you have ever dreamed of. Not because you are lucky — though you are — but because you refuse to settle for anything less.

I believe in you. Always have. Always will.

Your biggest fan,
[Your Name]`,
  },
  {
    id: "gf-16",
    title: "The Way You Fit Into My Life",
    recipient: "girlfriend",
    occasion: "reflection",
    tone: "heartfelt",
    length: "medium",
    content: `My Love,

I was thinking today about how seamlessly you have fit into my life. It is as if there was always a space shaped exactly like you, and I did not even know it existed until you filled it.

Before you, my routines were fine. My days were fine. My life was fine.

Then you arrived, and fine became extraordinary. The spaces in my apartment that used to feel empty now feel complete because your things are there next to mine. My evenings that used to blur together now have distinct memories because you are in them. My future that used to feel vague now has a shape because you are in it.

It is not that you changed who I am. It is that you completed something I did not realize was incomplete.

I love you,
[Your Name]`,
  },
  {
    id: "gf-17",
    title: "The Night We Stayed Up Until Dawn",
    recipient: "girlfriend",
    occasion: "memory",
    tone: "nostalgic",
    length: "long",
    content: `My Darling,

Remember that night we stayed up until dawn? The one where we started talking at midnight and suddenly the birds were singing and the sky was turning pink? We were not doing anything special. Just talking. Just being together.

I remember what we talked about. You told me about your childhood dog and how you buried his collar under your favorite tree. I told you about the time I got lost in a foreign city and ended up at a festival I was not invited to. We talked about the concept of eternity and whether we believe in past lives. We debated the best pizza topping and argued about which movie had the best soundtrack.

Somewhere around four in the morning, we ran out of things to say and just sat in comfortable silence. You rested your head on my shoulder, and I could feel your breathing slow down as you drifted in and out of sleep.

I remember thinking: This is it. This is what I have been looking for.

Not passion or excitement or grand romance. Just this. Being with someone until the sun comes up and feeling like no time has passed at all.

I would stay up until dawn with you a thousand more times.

Yours,
[Your Name]`,
  },
  {
    id: "gf-18",
    title: "Coffee Date With You",
    recipient: "girlfriend",
    occasion: "memory",
    tone: "cute",
    length: "short",
    content: `Hey Beautiful,

I was walking past our coffee shop today and I stopped. Through the window, I could see our usual table — the one by the window where you always sit because you like watching people walk by.

I remembered our first coffee date. You ordered something complicated with oat milk and caramel. I ordered black coffee like a basic person. You made fun of me for it, and I knew right then that I liked you.

Now our coffee orders have converged. You have me trying oat milk. I have you drinking black coffee on busy mornings. We have merged into one caffeine-addled unit.

I would not have it any other way.

Meet you at our table soon?

Love you,
[Your Name]`,
  },
  {
    id: "gf-19",
    title: "For The Days When You Feel Less Than",
    recipient: "girlfriend",
    occasion: "comfort",
    tone: "comforting",
    length: "medium",
    content: `My Love,

I am writing this for the days when you feel less than. The days when the voice in your head is unkind, when you look in the mirror and see flaws instead of beauty, when you compare your journey to everyone else's highlight reel.

On those days, I want you to read this.

You are not less than. You are not behind. You are not failing.

You are exactly where you need to be, learning exactly what you need to learn, becoming exactly who you are meant to become.

The things you see as flaws are the things I find most endearing about you. The curves you wish were different, the habits you wish you could break, the moments you wish you could redo — they are all part of what makes you you.

And I love you. All of you. Every imperfect, beautiful part.

On the hard days, let me be the mirror that shows you your true reflection.

I love you,
[Your Name]`,
  },
  {
    id: "gf-20",
    title: "The Song You Played On Repeat",
    recipient: "girlfriend",
    occasion: "nostalgic",
    tone: "nostalgic",
    length: "medium",
    content: `My Love,

I still have that song you played on repeat stuck in my head. You know the one. It came out the summer we met, and you played it so many times that Spotify sent you a notification about it.

Now, whenever I hear it, I am transported back to that time. I remember your apartment with the broken air conditioner. I remember the way you sang along off-key but with so much enthusiasm. I remember driving with the windows down, that song playing, your hand resting on my thigh.

Music has this power to bottle a moment in time. That song is our summer. It is the taste of cheap wine and the feeling of new love. It is late-night drives and early morning goodbyes.

I still listen to it sometimes. Just to remember.

Our song.

I love you,
[Your Name]`,
  },
  {
    id: "gf-21",
    title: "The Future Home We Will Build",
    recipient: "girlfriend",
    occasion: "future",
    tone: "dreamy",
    length: "long",
    content: `My Love,

I have been dreaming about the home we will build together. Not a house, necessarily — though I have ideas about that too — but a home. A place that will hold our life together.

I imagine a kitchen where we will learn to cook complicated recipes and fail gloriously. A living room with a couch that has seen better days but holds the shape of us. A bedroom where we will have our best conversations at 2 AM.

I imagine a bookshelf that grows with us, filled with books we have read to each other. A wall of photographs from our travels. A garden that we will neglect and revive in equal measure.

I imagine Sunday mornings that stretch into afternoons. Arguments that end in laughter. Quiet evenings where we read in the same room without saying a word.

I imagine a home that feels like you. Warm. Welcoming. Full of light.

I cannot wait to build it with you.

Yours, dreaming of home,
[Your Name]`,
  },
  {
    id: "gf-22",
    title: "Thank You For The Small Things",
    recipient: "girlfriend",
    occasion: "gratitude",
    tone: "grateful",
    length: "short",
    content: `Hey You,

Thank you for the small things.

Thank you for buying my favorite snacks without being asked. Thank you for sending me photos of dogs you see on the street. Thank you for remembering the name of that colleague I mentioned once. Thank you for making the bed even when you are running late. Thank you for laughing at my bad jokes.

Thank you for existing.

Love you,
[Your Name]`,
  },
  {
    id: "gf-23",
    title: "You Are My Safe Space",
    recipient: "girlfriend",
    occasion: "comfort",
    tone: "heartfelt",
    length: "medium",
    content: `My Love,

You are my safe space.

When the world feels too loud, too demanding, too chaotic, I come to you. And somehow, just being in your presence, things quiet down. The noise fades. The pressure lifts.

I do not have to perform for you. I do not have to be impressive or interesting or put-together. I can just be. Exhausted. Messy. Uncertain. And you do not flinch.

You meet me where I am, without judgment, without expectations. You offer me your steady presence, and it is the most grounding thing I have ever known.

Thank you for being my sanctuary.

Yours,
[Your Name]`,
  },
  {
    id: "gf-24",
    title: "The Adventure Of Growing Together",
    recipient: "girlfriend",
    occasion: "future",
    tone: "inspirational",
    length: "long",
    content: `My Beautiful Girlfriend,

They say that people change over time. And they are right. We will not be the same people five years from now that we are today. That used to scare me — the idea that love requires two people to stay the same in order to last.

But I have realized that the opposite is true. The most beautiful love stories are the ones where two people change together. Where they grow in the same direction. Where they evolve alongside each other, like trees whose roots intertwine as they reach for the sun.

I am excited to watch you change. I am excited to discover the person you will become. I am excited to change alongside you, to adapt to each other, to find new ways to love each other at every stage.

We are not static. We are growing. Together.

That is the adventure I signed up for.

I love you, today and every future version of you.

Yours,
[Your Name]`,
  },
  {
    id: "gf-25",
    title: "The Dinner You Burned And We Laughed About",
    recipient: "girlfriend",
    occasion: "funny",
    tone: "funny",
    length: "short",
    content: `Hey Chef,

Remember the dinner you burned? The one where the smoke alarm went off and we had to open every window in the apartment? The pasta was unrecognizable. The sauce had evaporated into a strange crust at the bottom of the pan.

And we laughed. We laughed so hard we could not breathe. We ended up ordering pizza and eating it on the floor because the kitchen smelled like a campfire.

I think about that night often. Not the burned food. But the way we handled it. The way we chose laughter over frustration. The way we turned a disaster into a memory.

That is us. And I love us.

Please keep burning dinners. The memories are worth it.

Love,
[Your Name]`,
  },
  {
    id: "gf-26",
    title: "The Woman You Are Becoming",
    recipient: "girlfriend",
    occasion: "inspirational",
    tone: "proud",
    length: "medium",
    content: `My Love,

I have been watching you lately. Not in a creepy way — in the way that someone watches someone they love grow.

I see the woman you are becoming. More confident than you were a year ago. More sure of what you want. More willing to say no to things that drain you and yes to things that light you up.

You are shedding the versions of yourself that no longer fit. You are stepping into your power. You are becoming more fully yourself with every passing month.

It is beautiful to witness.

I am proud of you. Not for any specific achievement — though I am proud of those too — but for the courage it takes to grow. For the bravery it requires to change.

Keep becoming.

I will be right here, cheering you on.

I love you,
[Your Name]`,
  },
  {
    id: "gf-27",
    title: "The Way You Laugh At My Jokes",
    recipient: "girlfriend",
    occasion: "cute",
    tone: "playful",
    length: "short",
    content: `Hey Beautiful,

I love the way you laugh at my jokes.

Even the bad ones. Especially the bad ones.

You have this laugh that starts in your chest and works its way up until your whole face is involved. Your eyes crinkle. Your head tilts back. Sometimes you snort, which makes me laugh even harder.

I find myself trying to make you laugh on purpose. Not because I am trying to be funny, but because your laugh is addictive. I want to be the reason for that sound.

Keep laughing. I will keep trying to earn it.

Love you,
[Your Name]`,
  },
  {
    id: "gf-28",
    title: "The First Time We Traveled Together",
    recipient: "girlfriend",
    occasion: "travel memory",
    tone: "storytelling",
    length: "long",
    content: `My Love,

I was looking at photos from our first trip together. Do you remember? We argued about what to pack. We missed our train and had to wait three hours at the station. Our Airbnb host canceled at the last minute, and we ended up in a strange hotel with questionable wallpaper.

And it was the best trip of my life.

Not because everything went perfectly. But because we navigated every disaster together with grace and humor. When we missed the train, you found a bookstore nearby and we spent the afternoon discovering obscure graphic novels. When the Airbnb fell through, you turned the hotel into an adventure, finding a diner across the street that served the best pancakes we have ever had.

I learned something about you on that trip. I learned that you are the person I want beside me when things go wrong. Because you do not crumble. You adapt. You find joy in unexpected places.

Traveling with you taught me that home is not a place. It is a person.

And you are my home, wherever we are.

I love you,
[Your Name]`,
  },
  {
    id: "gf-29",
    title: "The Quiet Morning I Watched You Sleep",
    recipient: "girlfriend",
    occasion: "tender",
    tone: "dreamy",
    length: "medium",
    content: `My Love,

This morning, I woke up before you. The light was soft and gray through the curtains. You were still sleeping, your face relaxed, your breathing deep and even.

I watched you for a while. I know that sounds strange, but I could not help it. In sleep, you looked so peaceful. The lines of worry that sometimes appear during the day were gone. Your hand was resting on the pillow next to your face, fingers slightly curled.

I thought about all the mornings I hope to have like this. Waking up next to you. Watching the light shift across your face. Feeling the quiet intimacy of being present while you rest.

These are the moments I will remember. Not the grand gestures, but the ordinary magic of being with you.

I love you. Sleep well, my love.

Yours,
[Your Name]`,
  },
  {
    id: "gf-30",
    title: "Everything I Want To Tell You In One Letter",
    recipient: "girlfriend",
    occasion: "deep love",
    tone: "heartfelt",
    length: "long",
    content: `My Dearest Love,

If I could pour everything I feel for you into one letter, it would overflow these pages. But let me try.

I love you. Those two words carry more weight than any poem I could write, any gesture I could make. I love you in the morning when your hair is messy and your eyes are barely open. I love you in the evening when we are tired and quiet. I love you in the middle of an argument when frustration runs high because underneath it all, I am still on your side.

You have changed me. Not in the dramatic, movie-montage way. But in the subtle, day-by-day way that true transformation happens. You have softened my edges. You have expanded my capacity for patience. You have taught me that love is not something you fall into, but something you build, brick by brick, choice by choice.

I want to build with you. I want to be the person you turn to when life gets complicated. I want to be the steady presence in your chaotic world. I want to celebrate your victories as if they were my own and hold space for your sorrows as if they were mine.

You are not just my girlfriend. You are my partner, my confidante, my favorite person. You are the highlight of my day and the dream I come home to.

Thank you for choosing me. Thank you for staying. Thank you for being exactly who you are.

I love you. Today. Tomorrow. Always.

Yours, completely and forever,
[Your Name]`,
  },
  {
    id: "gf-31",
    title: "The Text You Sent That Made My Day",
    recipient: "girlfriend",
    occasion: "cute",
    tone: "cute",
    length: "short",
    content: `Hey You,

Remember the text you sent me yesterday? Just a random photo of a cloud that looked like a dragon. No context. No explanation. Just a cloud dragon.

It made my entire day.

I love that you think of me when you see something funny or strange or beautiful. I love that you share your world with me in these small, casual ways. I love that we have built a language of inside jokes and random updates.

Keep sending me clouds. I will keep smiling at every single one.

Love you,
[Your Name]`,
  },
  {
    id: "gf-32",
    title: "The Day I Realized You Were The One",
    recipient: "girlfriend",
    occasion: "reflection",
    tone: "heartfelt",
    length: "medium",
    content: `My Love,

I have been asked before: When did you know she was the one? And I never had a single answer until I realized it was not one moment. It was a thousand small ones.

It was the way you made me tea without asking. It was the way you remembered that I do not like pickles. It was the way you listened to me talk about something I was passionate about, even though you had no interest in the topic. It was the way you looked at me when you thought I was not paying attention, your gaze soft and full of something I could not name.

It was the way you handled bad news with grace. The way you celebrated small victories. The way you were kind to people who could do nothing for you.

It was not one moment. It was all of them, adding up over time, until one day I looked at you and realized: This is the person I want beside me for everything.

I love you,
[Your Name]`,
  },
  {
    id: "gf-33",
    title: "The Dream I Had About Us",
    recipient: "girlfriend",
    occasion: "dreamy",
    tone: "dreamy",
    length: "medium",
    content: `My Love,

I had a dream about us last night. It was not particularly dramatic or meaningful. We were just living. You were reading on the couch, and I was cooking something in the kitchen. The radio was playing. You laughed at something you read and read it out loud to me. I came over and kissed the top of your head.

That was it. That was the dream.

But when I woke up, I felt this deep sense of peace. Because the dream felt like a memory of something that has not happened yet. It felt like a preview of our future.

I want that life with you. The simple, beautiful, ordinary life. Where we exist in the same space, doing our own things, touching base every so often with a kiss or a shared laugh.

I cannot wait for that life.

I love you,
[Your Name]`,
  },
  {
    id: "gf-34",
    title: "Why I Love Your Morning Voice",
    recipient: "girlfriend",
    occasion: "cute",
    tone: "playful",
    length: "short",
    content: `Hey Beautiful,

Your morning voice is my favorite version of you. It is raspy and low and slightly confused. You sound like you have just returned from a very long journey and are still adjusting to being back.

You say the funniest things in your morning voice. Half-formed thoughts. Nonsensical questions. Declarations about breakfast that you will not remember making.

I love it. I love the unfiltered, uninhibited version of you that exists before the world gets its hands on you.

Please never stop being a morning person. Or a non-morning person. Whatever you are. I love you either way.

Yours, sleepily,
[Your Name]`,
  },
  {
    id: "gf-35",
    title: "The Anniversary Of Our First Fight",
    recipient: "girlfriend",
    occasion: "reflection",
    tone: "reflective",
    length: "medium",
    content: `My Love,

Do you remember our first real fight? It was about something stupid. I do not even remember what started it. But I remember how it ended.

We both said things we did not mean. We both retreated to our separate corners. I spent the night convinced our relationship was over.

But the next morning, you texted me. Not an apology. Not an explanation. Just a photo of a dog wearing a sweater. And under it: "I still love you."

That was when I knew we would be okay. Not because we would never fight again — we have, and we will. But because we know how to find our way back to each other.

Fights do not scare me anymore. Because I know that at the end of every argument, there is a photo of a dog in a sweater waiting for us.

I love you,
[Your Name]`,
  },
  {
    id: "gf-36",
    title: "The Quality I Admire Most In You",
    recipient: "girlfriend",
    occasion: "appreciation",
    tone: "grateful",
    length: "medium",
    content: `My Love,

Of all the things I admire about you — and there are many — the quality I admire most is your resilience.

I have seen you face things that would break most people. I have watched you navigate loss, disappointment, and uncertainty. And through it all, you have kept moving forward. Not because you are immune to pain, but because you refuse to let pain define you.

You have this quiet strength that does not announce itself. It is not loud or aggressive. It is the steady current beneath the surface of your everyday life. It is what gets you out of bed on the hard days. It is what makes you try again after failure.

I admire your resilience. I learn from it. I am grateful to witness it.

Keep being strong. But also know that you do not have to be strong alone. I am here.

I love you,
[Your Name]`,
  },
  {
    id: "gf-37",
    title: "The Question I Forget To Ask",
    recipient: "girlfriend",
    occasion: "curious",
    tone: "tender",
    length: "short",
    content: `Hey You,

I ask you how your day was. I ask you what you want for dinner. I ask you if you have seen my keys.

But there is a question I forget to ask.

How are you? Not the surface-level answer. The real one. How is your heart? How is your mind? How are you sleeping? What is worrying you? What are you excited about?

I want to ask this question more often. And I want to really listen to the answer.

So: How are you, really?

I am listening.

I love you,
[Your Name]`,
  },
  {
    id: "gf-38",
    title: "The Version Of You Only I Get To See",
    recipient: "girlfriend",
    occasion: "intimate",
    tone: "heartfelt",
    length: "medium",
    content: `My Love,

There is a version of you that only I get to see.

The world sees the put-together version. The one who has her life in order, who answers emails promptly, who shows up on time. But I get to see the version that exists behind closed doors.

The one who dances badly in the kitchen. The one who cries at car commercials. The one who talks to her plants. The one who has irrational fears about moths. The one who still sleeps with the stuffed animal from her childhood.

I love that version of you. I love that you trust me enough to show me the parts of yourself that you keep hidden from everyone else. I love that I get to know the real you — not the curated version, but the messy, contradictory, beautiful human being underneath.

Thank you for letting me in.

I love you, all of you,
[Your Name]`,
  },
  {
    id: "gf-39",
    title: "For The Nights You Cannot Sleep",
    recipient: "girlfriend",
    occasion: "comfort",
    tone: "comforting",
    length: "medium",
    content: `My Love,

On the nights when sleep will not come, when your mind is racing with a thousand thoughts, I want you to know something.

You are safe.

The things you are worrying about — they will work out. The questions that are keeping you awake — they will find answers. The fears that feel overwhelming in the dark — they will seem smaller in the morning light.

I know it is hard to believe that when you are in the middle of it. I know that logic cannot always reach the places where anxiety lives. But I am telling you anyway, because sometimes we need to hear something enough times before we believe it.

You are safe. You are loved. You are not alone.

Try to rest. I am here. Always.

I love you,
[Your Name]`,
  },
  {
    id: "gf-40",
    title: "The Letter You Will Read On Our Wedding Day",
    recipient: "girlfriend",
    occasion: "future",
    tone: "passionate",
    length: "long",
    content: `My Love,

I am writing this now, long before you will read it. I do not know when our wedding day will be. I do not know what dress you will wear or what song will play when you walk down the aisle. I do not know if it will be sunny or raining, indoors or outdoors, intimate or grand.

But I know this: I will be waiting for you at the end of that aisle. And when I see you, everything else will disappear.

I have loved you in so many versions. I have loved you in the morning and at night. I have loved you through joy and sorrow. I have loved you when it was easy and when it was hard. And I will keep loving you, in every version of ourselves that we become.

On our wedding day, I will promise you things. I will promise to be faithful, to be present, to be your partner in everything. But the most important promise I will make is this: I will keep choosing you.

Every day. Every challenge. Every season. I will choose you.

Because you are my person. You are my home. You are the love of my life.

Until that day arrives, I will be here, loving you with everything I have.

Yours, already yours,
[Your Name]`,
  },
  {
    id: "gf-41",
    title: "Why I Love Watching You Cook",
    recipient: "girlfriend",
    occasion: "tender",
    tone: "tender",
    length: "short",
    content: `Hey Beautiful,

I love watching you cook. The way you taste things as you go. The way you adjust seasonings by instinct. The way you hum while you stir.

You are completely in your element. Focused but relaxed. Creative but precise.

Sometimes I just sit at the kitchen counter and watch you. You think I am on my phone, but I am watching you. The way you bite your lip when you are concentrating. The way you dance a little when a song you like comes on.

I love our life together. Even the ordinary moments. Especially the ordinary moments.

You are the best thing in my kitchen. And my life.

Love you,
[Your Name]`,
  },
  {
    id: "gf-42",
    title: "The Thing About Your Eyes",
    recipient: "girlfriend",
    occasion: "romantic",
    tone: "poetic",
    length: "short",
    content: `My Love,

The thing about your eyes is that they change color depending on the light. Sometimes they are green, sometimes brown, sometimes a shade I do not have a name for.

The thing about your eyes is that they crinkle at the corners when you smile genuinely, and that is how I know your smile is real.

The thing about your eyes is that they give you away. You cannot hide your feelings from me because your eyes tell me everything.

The thing about your eyes is that when they look at me, I feel seen in a way I have never felt before.

I love your eyes. I love everything they say without words.

Yours,
[Your Name]`,
  },
  {
    id: "gf-43",
    title: "The Way You Care About People",
    recipient: "girlfriend",
    occasion: "appreciation",
    tone: "grateful",
    length: "medium",
    content: `My Love,

I have been thinking about the way you care about people. It is not performative. It is not about being seen as a good person. You genuinely, deeply care about the well-being of others.

I see it in the way you check in on your friends when they are going through hard times. I see it in the way you remember small details about people's lives. I see it in the way you give your time and energy without keeping score.

Your capacity for compassion is one of the things I love most about you. In a world that often feels selfish, you are a reminder that kindness still exists.

Thank you for being the person you are. The world is better because of you. And I am better because of you.

I love you,
[Your Name]`,
  },
  {
    id: "gf-44",
    title: "The Night You Fell Asleep On My Shoulder",
    recipient: "girlfriend",
    occasion: "memory",
    tone: "nostalgic",
    length: "short",
    content: `Hey You,

Remember the night you fell asleep on my shoulder on the train? We were both exhausted. You leaned into me, and within minutes, you were out. Your breathing slowed. Your hand relaxed in mine.

I sat there for the rest of the ride, not moving, not wanting to wake you. People got on and off. The city passed by outside the window. And I just sat there, holding you up, feeling the weight of your trust.

It was one of the best moments of my life.

I love you,
[Your Name]`,
  },
  {
    id: "gf-45",
    title: "The Life I Want To Give You",
    recipient: "girlfriend",
    occasion: "future",
    tone: "inspirational",
    length: "medium",
    content: `My Love,

I have been thinking about the life I want to give you.

Not a life of luxury — though I would give you that too if I could. But a life of small, consistent joys. A life where you feel safe. A life where you are free to pursue your passions without guilt. A life where you are loved so thoroughly that you never doubt your worth.

I want to give you a home where you can be your truest self. A partnership where your voice is heard and valued. A future where your dreams are not sacrificed but nurtured.

I want to give you a love that is steady. Not the kind that burns bright and fades, but the kind that endures. The kind that is still there on Monday morning, not just Saturday night.

This is the life I want to build with you. Day by day. Choice by choice.

I love you,
[Your Name]`,
  },
  {
    id: "gf-46",
    title: "Your Weird Habits That I Adore",
    recipient: "girlfriend",
    occasion: "funny",
    tone: "playful",
    length: "short",
    content: `Hey Weirdo,

You have some strange habits, and I adore every single one of them.

The way you eat Oreos by scraping the cream off first with your teeth. The way you organize your closet by color even though you can never find anything. The way you talk to yourself when you think no one is listening. The way you have a specific mug for each day of the week.

These quirks are what make you you. And I love you exactly as you are — strange habits and all.

Please never change. Well, maybe the Oreo thing. That one is objectively wrong.

Love you,
[Your Name]`,
  },
  {
    id: "gf-47",
    title: "The Heartbreak You Carried Before Me",
    recipient: "girlfriend",
    occasion: "comfort",
    tone: "comforting",
    length: "medium",
    content: `My Love,

I know there was a before me. I know there were heartbreaks and disappointments. I know there were versions of you that loved and lost.

Sometimes I think about the person you were before we met. The wounds you carried. The walls you built. The lessons you learned the hard way.

I wish I could have been there to protect you from some of that pain. But I also know that those experiences shaped you into the person I love today. Your scars are part of your story.

What I want you to know is this: You do not have to carry those hurts alone anymore. I am here. I will be gentle with your heart. I will not add to your collection of wounds.

You are safe with me.

I love you,
[Your Name]`,
  },
  {
    id: "gf-48",
    title: "When You Accomplished Something Big",
    recipient: "girlfriend",
    occasion: "proud",
    tone: "proud",
    length: "medium",
    content: `My Love,

I will never forget the day you achieved that thing you had been working toward for so long. I watched you prepare, struggle, doubt yourself, and keep going anyway. I watched you put in the work when no one was watching.

And then you did it. You actually did it.

My heart swelled with so much pride I thought it might burst. Not because I doubted you — I never did — but because I knew how much it meant to you. I knew the sacrifices you had made. I knew the nights you stayed up, the moments you wanted to quit, the strength it took to keep going.

You did that. You.

And I have never been prouder of anyone in my life.

I love you. Keep achieving. Keep growing. Keep proving everyone who ever doubted you wrong.

Your biggest fan,
[Your Name]`,
  },
  {
    id: "gf-49",
    title: "The Peace I Find In Your Presence",
    recipient: "girlfriend",
    occasion: "reflection",
    tone: "heartfelt",
    length: "medium",
    content: `My Love,

There is a peace I find in your presence that I have never found anywhere else.

When I am with you, my mind stops racing. The constant hum of anxiety that lives in my chest quiets down. I breathe deeper. I move slower. I exist more fully.

It is not that you fix everything. It is that you make everything feel manageable. The problems are still there, but they seem smaller. The worries still exist, but they feel less overwhelming.

Some people drain your energy. Some people add to your stress. But you — you are restorative. Being with you is like coming up for air after being underwater.

I hope I give you some of that peace too.

Yours,
[Your Name]`,
  },
  {
    id: "gf-50",
    title: "Every Version Of You, Past And Future",
    recipient: "girlfriend",
    occasion: "soulmate",
    tone: "soulmate",
    length: "long",
    content: `My Beautiful Soulmate,

I have been thinking about all the versions of you that exist.

The child you were — curious and fearless, with scraped knees and too many questions. The teenager you were — awkward and hopeful, trying to figure out who you were. The young adult you were — making mistakes, learning lessons, becoming.

The you of today — the person I love. The person who has been shaped by joy and pain, by success and failure, by every choice that led you here.

And the future versions of you — the woman you are still becoming. The one who will grow wiser, stronger, more fully herself. I cannot wait to meet her.

I love every version of you. Past, present, and future. They are all part of the person I have chosen.

You are my soulmate. Not because we are the same, but because we complete each other. Not because we never struggle, but because we always find our way back.

Thank you for being you. In every version.

Yours, through all time,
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
  {
    id: "bf-11",
    title: "The Strongest Man I Know",
    recipient: "boyfriend",
    occasion: "appreciation",
    tone: "proud",
    length: "medium",
    content: `My Love,

You are the strongest man I know. And I am not just talking about physical strength — though that is impressive too. I am talking about the quiet strength you carry every day.

The strength to keep going when things are hard. The strength to admit when you are wrong. The strength to be vulnerable with me. The strength to cry when you need to. The strength to ask for help.

Real strength is not about never falling. It is about getting back up. And I have watched you get back up more times than I can count.

I am so proud of the man you are. Not for any specific achievement, but for the character you show every single day.

You are my hero.

I love you,
[Your Name]`,
  },
  {
    id: "bf-12",
    title: "The Way You Make Me Laugh",
    recipient: "boyfriend",
    occasion: "funny",
    tone: "playful",
    length: "short",
    content: `Hey You,

You know what I love most about you? The way you make me laugh.

Not just a polite chuckle. I am talking about the kind of laugh that makes my stomach hurt and tears stream down my face. The kind of laugh that makes people in the next room wonder what is going on.

You have this gift of finding humor in everyday situations. You can make a trip to the grocery store feel like a comedy show. You can turn a bad day into a good one with a single silly comment.

I never knew I could laugh this much with one person. Thank you for being my personal comedian.

Love you,
[Your Name]`,
  },
  {
    id: "bf-13",
    title: "I See The Pressure You Carry",
    recipient: "boyfriend",
    occasion: "supportive",
    tone: "comforting",
    length: "medium",
    content: `My Love,

I see the pressure you carry. I see the weight on your shoulders that you try to hide from everyone, including me. I see the way you push yourself, the way you take on more than you should, the way you feel responsible for everything.

I want you to know that you do not have to carry it all alone. That is what partnership means. I am here to share the load.

You do not have to be strong all the time. You do not have to have all the answers. You do not have to solve every problem by yourself.

Let me help you. Let me carry some of the weight. Let me be the person you can lean on when you are tired.

You have carried so much for so long. Rest now. I have you.

I love you,
[Your Name]`,
  },
  {
    id: "bf-14",
    title: "The Day You Stood Up For Me",
    recipient: "boyfriend",
    occasion: "memory",
    tone: "grateful",
    length: "medium",
    content: `My Love,

I will never forget the day you stood up for me. Someone had said something unkind, and you did not hesitate. You defended me with such conviction, such certainty, that I felt like the most protected person in the world.

But here is the thing — I did not need you to defend me. I can fight my own battles. What moved me was that you wanted to. That your instinct was to protect me.

That moment showed me something about your character. You are loyal. You are protective. You do not tolerate anyone hurting the people you love.

I felt so safe in that moment. So cherished. So loved.

Thank you for being my protector. But also thank you for knowing when I do not need protecting.

I love you,
[Your Name]`,
  },
  {
    id: "bf-15",
    title: "Your Hands",
    recipient: "boyfriend",
    occasion: "romantic",
    tone: "tender",
    length: "short",
    content: `My Love,

I love your hands.

I love the way they look when they are holding a coffee cup. I love the way they move when you are explaining something. I love the way they feel when they are holding mine.

Your hands are strong but gentle. Capable but tender. They work hard and they hold me softly.

I love when you run your fingers through my hair. I love when you trace patterns on my skin. I love when you cup my face and kiss me.

Your hands are one of my favorite things about you.

I love you,
[Your Name]`,
  },
  {
    id: "bf-16",
    title: "The Way You Love Your Family",
    recipient: "boyfriend",
    occasion: "appreciation",
    tone: "grateful",
    length: "medium",
    content: `My Love,

One of the things that made me fall in love with you is the way you love your family.

I see the way you take care of them. The way you check in on your parents. The way you are patient with your siblings. The way you show up for family events even when you are tired.

The way a man treats his family tells you a lot about his character. And the way you treat yours tells me that you are kind, loyal, and deeply loving.

I know that the way you love your family is the way you will love our family someday. And that makes me so excited for our future.

I love you,
[Your Name]`,
  },
  {
    id: "bf-17",
    title: "The Night We Talked Until 4 AM",
    recipient: "boyfriend",
    occasion: "memory",
    tone: "nostalgic",
    length: "long",
    content: `My Love,

Remember that night we talked until 4 AM? We were lying in bed, the lights were off, and we just started talking. About everything. About nothing.

We talked about our childhoods. The things we were afraid of as kids. The dreams we had that we have since let go of. The people who shaped us.

We talked about our fears. The ones we do not admit to anyone. The ones that keep us up at night. The ones that feel silly in the light of day.

We talked about our hopes. The places we want to go. The things we want to achieve. The person we want to become.

Somewhere around 3 AM, I realized something. I had never been this open with anyone before. And it was not because you asked the right questions. It was because you created a space where I felt safe enough to answer them honestly.

That night changed something in me. It made me trust you in a way I had never trusted anyone.

Thank you for staying up with me. For listening. For sharing yourself with me too.

I love you,
[Your Name]`,
  },
  {
    id: "bf-18",
    title: "Why I Admire Your Ambition",
    recipient: "boyfriend",
    occasion: "inspirational",
    tone: "proud",
    length: "medium",
    content: `My Love,

I admire your ambition. The way you set goals and work toward them with relentless determination. The way you refuse to settle for mediocrity. The way you dream big and then put in the work to make those dreams real.

Some people talk about what they want to do. You actually do it.

I have watched you sacrifice short-term comfort for long-term gain. I have watched you work late, study hard, and push through exhaustion because you know what you are working toward.

Your ambition is not about ego or status. It is about becoming the best version of yourself. And that is something I deeply respect.

Keep chasing your dreams. I will be right here, cheering you on every step of the way.

I love you,
[Your Name]`,
  },
  {
    id: "bf-19",
    title: "The Way You Hold Me When I Cry",
    recipient: "boyfriend",
    occasion: "comfort",
    tone: "emotional",
    length: "medium",
    content: `My Love,

Do you know what I love about the way you hold me when I cry? You do not try to fix it. You do not tell me to stop. You do not offer solutions or advice.

You just hold me.

You wrap your arms around me and let me fall apart in the safety of your embrace. You let me cry until I have no tears left. You stroke my hair and let me know, without words, that I am not alone.

Sometimes there is nothing to fix. Sometimes I just need to feel my feelings. And you understand that. You give me space to be human.

Thank you for not being afraid of my tears. Thank you for holding space for my emotions. Thank you for loving me through every feeling.

I love you,
[Your Name]`,
  },
  {
    id: "bf-20",
    title: "The Future Father You Will Be",
    recipient: "boyfriend",
    occasion: "future",
    tone: "dreamy",
    length: "medium",
    content: `My Love,

I was thinking today about the father you will be someday. And the thought made me smile so big.

I imagine you teaching our children how to ride a bike. Patiently running behind them, letting them fall, helping them get back up. I imagine you reading bedtime stories with different voices for each character. I imagine you at school events, cheering louder than any other parent.

I imagine you teaching them important things. Kindness. Integrity. How to treat others with respect. How to chase their dreams. I imagine you being the kind of father they will look up to and confide in.

You have so much love to give. I see it in the way you care about the people in your life. And I know you will pour that love into our children.

I cannot wait to see you become a father. You are going to be amazing.

I love you,
[Your Name]`,
  },
  {
    id: "bf-21",
    title: "For The Days When You Feel Invisible",
    recipient: "boyfriend",
    occasion: "supportive",
    tone: "comforting",
    length: "medium",
    content: `My Love,

On the days when you feel invisible, when you feel like no one sees how hard you are trying, when you wonder if any of it matters — I want you to know that I see you.

I see the effort you put in when no one is watching. I see the way you show up even when you do not want to. I see the sacrifices you make that go unnoticed.

You matter. Not because of what you achieve, but because of who you are. Your worth is not tied to your productivity or your success. It is inherent. It is unchanging.

And I see you. I will always see you.

On the invisible days, look at me. I am right here. I see you.

I love you,
[Your Name]`,
  },
  {
    id: "bf-22",
    title: "Your Quiet Competence",
    recipient: "boyfriend",
    occasion: "appreciation",
    tone: "proud",
    length: "short",
    content: `Hey Handsome,

One of the things I love about you is your quiet competence. You do not need to announce what you are going to do. You just do it.

You fix things around the house without being asked. You handle difficult situations with calm efficiency. You figure things out without making a fuss.

You are not the type to boast or show off. You just quietly get things done. And I find that incredibly attractive.

Thank you for being the person who handles things. I notice. And I appreciate it more than you know.

Love you,
[Your Name]`,
  },
  {
    id: "bf-23",
    title: "The Day We Met",
    recipient: "boyfriend",
    occasion: "memory",
    tone: "nostalgic",
    length: "long",
    content: `My Love,

Do you remember the day we met? I remember everything about it. The weather. What I was wearing. The song that was playing when you walked in.

I remember being struck by how comfortable you seemed. Not in an arrogant way, but in a way that suggested you were at peace with who you were. You were not trying to impress anyone. You were just being yourself.

We talked for hours that first time. I remember thinking that I could listen to you talk forever. Your voice had this quality that made everything you said sound important.

When we said goodbye, I remember feeling something I could not name. A pull. A curiosity. A desire to know more.

I did not know then that you would become the most important person in my life. But looking back, I realize that something in me knew. Something in me recognized you before my mind could catch up.

Thank you for being the person I was looking for, even before I knew I was looking.

I love you,
[Your Name]`,
  },
  {
    id: "bf-24",
    title: "You Deserve Softness",
    recipient: "boyfriend",
    occasion: "comfort",
    tone: "comforting",
    length: "short",
    content: `My Love,

You deserve softness.

The world asks so much of you. It asks you to be strong, to provide, to protect, to perform. It asks you to suppress your emotions and carry on.

But with me, you do not have to be any of those things. With me, you can be soft. You can be tired. You can be unsure. You can be vulnerable.

I will hold you without judgment. I will listen without trying to fix. I will love you without conditions.

You deserve softness. And I will give it to you, always.

I love you,
[Your Name]`,
  },
  {
    id: "bf-25",
    title: "The Way You Look At Me",
    recipient: "boyfriend",
    occasion: "romantic",
    tone: "passionate",
    length: "short",
    content: `My Love,

The way you look at me is my favorite thing.

You have this look — your eyes soften, your focus narrows, and for a moment, it is like nothing else exists. You are not looking at my face or my body. You are looking at me. The real me.

I feel so seen when you look at me like that. So known. So loved.

I hope you can see the same thing in my eyes when I look at you. Because I feel the same way.

Keep looking at me like that. I will spend my whole life trying to deserve that look.

I love you,
[Your Name]`,
  },
  {
    id: "bf-26",
    title: "When You Cook For Me",
    recipient: "boyfriend",
    occasion: "tender",
    tone: "grateful",
    length: "medium",
    content: `My Love,

There is something so intimate about watching you cook for me. The way you move around the kitchen with purpose. The way you taste and adjust. The way you plate the food with care.

It is not just about the food — though the food is always delicious. It is about the act of nourishing me. The time and effort you put into creating something that will sustain me.

When you cook for me, I feel cared for. I feel like I matter. I feel like you want to take care of me.

Thank you for every meal you have made me. Thank you for every time you have fed me, not just with food, but with love.

I love you,
[Your Name]`,
  },
  {
    id: "bf-27",
    title: "The Best Quality About You",
    recipient: "boyfriend",
    occasion: "appreciation",
    tone: "heartfelt",
    length: "medium",
    content: `My Love,

If I had to choose the best quality about you — and this is hard because there are so many — I would say it is your kindness.

Not the performative kindness that people show in public. But the quiet, consistent kindness you show when no one is watching. The way you are patient with service staff. The way you help strangers without expecting anything in return. The way you are gentle with people who are struggling.

Your kindness is not a strategy. It is not a way to get people to like you. It is simply who you are, at your core.

In a world that can be cruel, your kindness is a gift. To everyone who knows you. But especially to me.

Thank you for being kind. It is the sexiest thing about you.

I love you,
[Your Name]`,
  },
  {
    id: "bf-28",
    title: "The Trip That Almost Did Not Happen",
    recipient: "boyfriend",
    occasion: "adventure",
    tone: "storytelling",
    length: "long",
    content: `My Love,

Remember the trip that almost did not happen? We had planned it for months. Then your work schedule changed. Then my car broke down. Then the weather forecast looked terrible. Everything was working against us.

We almost canceled. We were sitting on your couch, laptops open, ready to email the cancellation. And then you looked at me and said, "Let us just go anyway."

So we went. It rained the entire weekend. The cabin we rented had a leaky roof. The hiking trails were closed. By all measures, it was a disaster.

But it was the best trip of my life.

We spent the weekend playing board games by the fireplace. We read books out loud to each other. We made elaborate meals with the limited groceries we had. We talked more deeply than we had in months.

That trip taught me something important. It is not about the destination. It is about who you are with. And being with you makes any place feel like paradise.

I love you,
[Your Name]`,
  },
  {
    id: "bf-29",
    title: "The Apology You Did Not Have To Make",
    recipient: "boyfriend",
    occasion: "gratitude",
    tone: "grateful",
    length: "medium",
    content: `My Love,

I still think about the apology you gave me that one time. The one you did not have to make.

You had not done anything wrong. It was a misunderstanding. Most people would have stood their ground, insisted they were right, let the argument fester.

But you did not. You came to me and apologized — not because you were wrong, but because our relationship mattered more than being right.

That moment showed me so much about your character. It showed me that you value us over your ego. It showed me that you are secure enough to apologize even when it is not your fault. It showed me that you prioritize connection over winning.

That is rare. That is precious. That is one of the reasons I love you.

Thank you for choosing us.

I love you,
[Your Name]`,
  },
  {
    id: "bf-30",
    title: "The Man You Are Becoming",
    recipient: "boyfriend",
    occasion: "inspirational",
    tone: "proud",
    length: "long",
    content: `My Love,

I have been with you long enough to see you grow. And let me tell you — the man you are becoming is extraordinary.

You are more patient than you used to be. More self-aware. More intentional about the way you move through the world.

I see the way you handle challenges now compared to when we first started dating. You used to react. Now you respond. You used to let your emotions control you. Now you understand them. You used to avoid difficult conversations. Now you lean into them.

Growth is not always visible in the moment. But when I look back at the man I met and compare him to the man I am with now, I am in awe.

You are becoming the best version of yourself. And I am so honored to witness it.

Keep growing. Keep becoming. I will be right here, loving you through every version.

I love you,
[Your Name]`,
  },
  {
    id: "bf-31",
    title: "The Way You Make Ordinary Days Special",
    recipient: "boyfriend",
    occasion: "gratitude",
    tone: "grateful",
    length: "short",
    content: `Hey You,

Thank you for making ordinary days special.

It is not always about grand gestures or elaborate dates. Sometimes it is just the way you suggest takeout and a movie on a Tuesday. The way you send me a funny meme in the middle of the afternoon. The way you make even a trip to the hardware store feel like an adventure.

You have a gift for turning mundane moments into memories.

Thank you for making my ordinary days extraordinary.

I love you,
[Your Name]`,
  },
  {
    id: "bf-32",
    title: "The Secret Language We Share",
    recipient: "boyfriend",
    occasion: "cute",
    tone: "playful",
    length: "short",
    content: `My Love,

We have developed a secret language. A collection of inside jokes, shared references, and unspoken understandings that no one else would understand.

A single word can make us both laugh. A certain look can communicate an entire paragraph. We can finish each other's sentences, and sometimes we do not even need to start them.

I love our secret language. It is proof of how connected we are. It is the invisible thread that ties us together.

Thank you for building this world with me. It is my favorite place to be.

I love you,
[Your Name]`,
  },
  {
    id: "bf-33",
    title: "You Are Not Your Mistakes",
    recipient: "boyfriend",
    occasion: "comfort",
    tone: "comforting",
    length: "medium",
    content: `My Love,

I need you to hear this: You are not your mistakes.

You are not the times you failed. You are not the words you wish you could take back. You are not the moments you fell short.

You are the person who keeps trying. You are the person who learns and grows. You are the person who gets back up.

Your mistakes do not define you. They refine you.

So please be gentle with yourself. You are doing the best you can with what you have. And that is enough.

I love you. All of you. Including the parts you consider mistakes.

Yours,
[Your Name]`,
  },
  {
    id: "bf-34",
    title: "The Night You Sang To Me",
    recipient: "boyfriend",
    occasion: "memory",
    tone: "romantic",
    length: "medium",
    content: `My Love,

I will never forget the night you sang to me.

You were embarrassed. You kept saying you were not a good singer. Your voice cracked in the middle of the song. You almost stopped halfway through.

But you kept going. Because I asked you to. Because you wanted to give me something that cost you something.

And it was the most beautiful thing I had ever heard. Not because of the quality of your voice, but because of the courage it took to be vulnerable in front of me.

That night, I fell in love with you a little more. Not despite your cracked voice, but because of it.

Thank you for singing to me. Please do it again.

I love you,
[Your Name]`,
  },
  {
    id: "bf-35",
    title: "The Person I Come Home To",
    recipient: "boyfriend",
    occasion: "just because",
    tone: "heartfelt",
    length: "medium",
    content: `My Love,

You are the person I come home to.

After a long day, after the commute, after all the demands of the world — you are the person I am walking toward. Not just a place. A person.

And when I walk through the door, and I see your face, everything else falls away. The stress of the day. The frustrations. The exhaustion. It all becomes background noise because you are right in front of me.

You are my home. Not the apartment we share, but you. Your presence. Your welcome. Your love.

Thank you for being the person I get to come home to. It is the best part of my day.

I love you,
[Your Name]`,
  },
  {
    id: "bf-36",
    title: "The Adventure We Have Not Had Yet",
    recipient: "boyfriend",
    occasion: "future",
    tone: "dreamy",
    length: "medium",
    content: `My Love,

I have been dreaming about the adventure we have not had yet.

Maybe it is a road trip with no destination, just the open road and us. Maybe it is a country we have never been to, where we do not speak the language and have to rely on each other. Maybe it is something simple, like learning to dance together or building something with our hands.

I do not know what our next adventure will be. But I know who I want to share it with.

Every adventure with you is better than any destination alone. So let us keep exploring. Keep discovering. Keep creating memories.

The best adventure is the one we have not had yet.

I love you, ready for whatever comes next,
[Your Name]`,
  },
  {
    id: "bf-37",
    title: "Your Voice Is My Favorite Sound",
    recipient: "boyfriend",
    occasion: "romantic",
    tone: "tender",
    length: "short",
    content: `My Love,

Your voice is my favorite sound.

I love it when you call my name from across the room. I love it when you read something out loud and your voice takes on a different rhythm. I love it when you whisper in the dark, when the whole world is asleep and it is just us.

I love the way your voice sounds first thing in the morning, rough and warm. I love the way it sounds when you are excited about something, the way it rises and quickens.

Your voice is the soundtrack of my life. And I never get tired of hearing it.

Keep talking. I will keep listening.

I love you,
[Your Name]`,
  },
  {
    id: "bf-38",
    title: "When You Thought I Was Not Watching",
    recipient: "boyfriend",
    occasion: "tender",
    tone: "tender",
    length: "medium",
    content: `My Love,

I saw you the other day when you thought I was not watching. You were helping an elderly woman carry her groceries to her car. You did it so naturally, without hesitation, without looking around to see if anyone was noticing.

You just helped her because she needed help.

That moment reminded me why I fell in love with you. Not because of the things you do for me, but because of the person you are when you think no one is looking.

You are good. Genuinely, deeply good. Not for show. Not for recognition. Just because that is who you are.

I am so lucky to love someone so good.

I love you,
[Your Name]`,
  },
  {
    id: "bf-39",
    title: "The Text That Saved My Day",
    recipient: "boyfriend",
    occasion: "gratitude",
    tone: "grateful",
    length: "short",
    content: `Hey You,

Remember the day I was having the worst time? Everything was going wrong. I was stressed, exhausted, and ready to give up.

And then you texted me. Just a simple message. "Thinking of you. Hope your day gets better."

It was such a small thing. But it changed everything. Knowing that you were thinking of me, that I was on your mind — it gave me the strength to keep going.

Thank you for thinking of me. Thank you for being the bright spot in my dark days.

I love you,
[Your Name]`,
  },
  {
    id: "bf-40",
    title: "The Life We Are Building, One Day At A Time",
    recipient: "boyfriend",
    occasion: "future",
    tone: "romantic",
    length: "long",
    content: `My Love,

Sometimes I stop and look at our life together, and I am overwhelmed with gratitude. Not because our life is perfect — it is not. But because it is ours. We built it, piece by piece, day by day.

We started with nothing but feelings. And we have built something real. A home. A partnership. A shared history.

We have built routines that comfort us. Inside jokes that belong only to us. A way of communicating that no one else could understand.

We have built trust through honesty. Love through consistency. Commitment through choosing each other, over and over.

And we are still building. Every day, we add something new. A memory. A lesson. A deeper understanding of each other.

Our life together is a work in progress. And that is the most beautiful thing about it. Because it means we are not done yet. The best is still ahead.

Thank you for building this life with me. I cannot wait to see what we create next.

I love you, today and every day we build together,
[Your Name]`,
  },
  {
    id: "bf-41",
    title: "The Guy Who Stole My Heart",
    recipient: "boyfriend",
    occasion: "cute",
    tone: "cute",
    length: "short",
    content: `Hey Handsome,

Remember the guy who stole my heart? It was you. You walked into my life and took it without me even noticing.

I did not realize it was happening at first. I just knew that I wanted to talk to you more, spend more time with you, make you smile. And then one day, I realized that my heart was not mine anymore. It was yours.

I am not asking for it back. You can keep it.

Just take care of it, okay?

Love you,
[Your Name]`,
  },
  {
    id: "bf-42",
    title: "The Shoulder I Cry On",
    recipient: "boyfriend",
    occasion: "comfort",
    tone: "emotional",
    length: "medium",
    content: `My Love,

You are the shoulder I cry on. The person I turn to when the world feels too heavy. The one who holds me without needing an explanation.

I have cried on your shoulder after bad days. After disappointments. After losses. I have cried tears of joy and tears of frustration. And every time, you have been there, steady and warm.

You never make me feel like a burden for needing to cry. You never rush me. You never minimize my feelings. You just hold me and let me release everything I have been carrying.

Thank you for being my safe place to fall apart. And thank you for helping me put myself back together.

I love you,
[Your Name]`,
  },
  {
    id: "bf-43",
    title: "The Way You Chase Your Dreams",
    recipient: "boyfriend",
    occasion: "inspirational",
    tone: "proud",
    length: "medium",
    content: `My Love,

I love watching you chase your dreams. There is something so attractive about watching someone pursue what they want with determination and passion.

You do not wait for opportunities to come to you. You create them. You do not make excuses. You find ways. You do not let fear stop you. You move through it.

I have learned so much from watching you. You have taught me that dreams are not just fantasies — they are blueprints for action. You have shown me that the only way to fail is to stop trying.

Keep chasing your dreams. I will be right beside you, running alongside you, cheering you on.

And when you achieve them — and you will — I will be there to celebrate with you.

I love you,
[Your Name]`,
  },
  {
    id: "bf-44",
    title: "The First Time You Said I Love You",
    recipient: "boyfriend",
    occasion: "memory",
    tone: "nostalgic",
    length: "medium",
    content: `My Love,

I remember the first time you said I love you. We were lying on the grass in the park, looking up at the clouds. You said it so casually that I almost missed it. Like it was the most natural thing in the world.

But I heard it. And my heart stopped.

I did not say it back right away. I was too stunned. Too overcome. But I remember thinking: I have been waiting to hear those words from you. I just did not know how much until now.

I have said I love you many times since then. To you, to my family, to friends. But that first time — your voice, the way you said it, the way the sunlight was hitting your face — I will never forget it.

Thank you for saying it first. Thank you for being brave enough to be vulnerable.

I love you too. Always have. Always will.

Yours,
[Your Name]`,
  },
  {
    id: "bf-45",
    title: "The Comfort Of Your Silence",
    recipient: "boyfriend",
    occasion: "reflection",
    tone: "heartfelt",
    length: "medium",
    content: `My Love,

There is a comfort in your silence that I have never found anywhere else.

We can be in the same room, doing separate things, not saying a word, and I feel completely connected to you. Your presence alone is enough. I do not need entertainment or conversation. I just need you near me.

I love the silences we share. The ones that are not awkward or heavy. The ones that feel like a shared breath, a mutual understanding.

Some people fill every silence because they are uncomfortable with stillness. But we do not need to fill anything. We can just be.

Thank you for being comfortable enough to be silent with me.

I love you,
[Your Name]`,
  },
  {
    id: "bf-46",
    title: "The Song That Reminds Me Of You",
    recipient: "boyfriend",
    occasion: "romantic",
    tone: "romantic",
    length: "short",
    content: `My Love,

There is a song that reminds me of you. It came on the radio today, and I stopped everything to listen.

It is not even our song. It is just a song that captures the way I feel about you. The lyrics could have been written about us. The melody feels like the rhythm of my heart when you are near.

I have a playlist of songs that remind me of you now. It keeps growing. Because every love song I hear, I think of you.

You have become the music in my life.

I love you,
[Your Name]`,
  },
  {
    id: "bf-47",
    title: "The Way You Make Everything Okay",
    recipient: "boyfriend",
    occasion: "gratitude",
    tone: "grateful",
    length: "short",
    content: `Hey You,

You have this incredible ability to make everything okay.

Not because you fix all my problems. But because when I am with you, the problems do not feel so overwhelming. You have a calming presence that makes me feel like, no matter what happens, we will figure it out together.

When I am spiraling, you ground me. When I am anxious, you soothe me. When I am lost, you help me find my way.

You make everything okay just by being you.

Thank you for that.

I love you,
[Your Name]`,
  },
  {
    id: "bf-48",
    title: "The First Year Vs. Now",
    recipient: "boyfriend",
    occasion: "anniversary",
    tone: "reflective",
    length: "long",
    content: `My Love,

I was looking at photos from our first year together. We looked so young. So hopeful. So unaware of everything that was coming.

In our first year, we were careful with each other. We were on our best behavior. We were still figuring out how to be together.

Now, we are not careful anymore. We are real. We have seen each other at our worst and chosen to stay. We have had fights that felt like endings and emerged stronger. We have built something that can withstand storms.

In our first year, we thought we knew what love was. Now I realize we had no idea. Love in the first year is easy. Love after years of shared life is something else entirely. It is deeper. It is harder. It is more beautiful.

I would not trade our first year for anything. But I would not go back to it either. I love what we have now too much.

Happy anniversary, my love. Here is to many more years of real, deep, enduring love.

I love you,
[Your Name]`,
  },
  {
    id: "bf-49",
    title: "The Message I Needed To Send",
    recipient: "boyfriend",
    occasion: "just because",
    tone: "passionate",
    length: "medium",
    content: `My Love,

I need to tell you something. Right now, in this moment, I am overwhelmed with love for you.

It hit me suddenly. I was just going about my day, and then a thought of you crossed my mind, and suddenly I could feel how much I love you. It is not always a conscious feeling. Sometimes it lives in the background, a steady hum. But right now, it is loud and clear and undeniable.

I love you. I love the way you exist in the world. I love the way you treat people. I love the way you make me feel. I love the future we are building. I love the past we have shared. I love the present moment, right now, just because you are in it.

I needed you to know that. Right now, in this moment, you are the best thing in my life.

I love you,
[Your Name]`,
  },
  {
    id: "bf-50",
    title: "The Man I Want To Marry Someday",
    recipient: "boyfriend",
    occasion: "future",
    tone: "soulmate",
    length: "long",
    content: `My Love,

I want to marry you someday.

I do not know when. I do not know where. I do not know what dress I will wear or what song will play. But I know that I want to marry you.

I want to stand in front of the people we love and promise you forever. I want to hold your hands and look into your eyes and mean every single word of the vows I will say.

I want to call you my husband. I want to share a last name with you. I want to build a home and a family and a life with you.

I have thought about this a lot. And I have never doubted it.

Marrying you is not a question of if. It is a question of when.

I love you. And I cannot wait to be your wife.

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
  {
    id: "wife-11",
    title: "The Mother Of My Children",
    recipient: "wife",
    occasion: "family",
    tone: "emotional",
    length: "long",
    content: `My Beloved Wife,

I watched you with our children today, and I was moved to tears. Not the kind that fall, but the kind that fill your heart until it feels like it might overflow.

You are the mother of my children. The woman who carried them, nurtured them, shaped them. You have given them the best parts of yourself — your patience, your wisdom, your endless capacity for love.

I see you tired at the end of the day, running on empty, and still finding the energy to kiss a scraped knee or read one more story. I see you sacrifice your own comfort for theirs without a second thought. I see you worry about them, pray for them, dream for them.

You make motherhood look effortless. But I know it is not. I see the effort you pour into every single day.

Our children are who they are because of you. They are kind because you taught them kindness. They are brave because you showed them courage. They are loved because you love them so completely.

Thank you for being the mother of my children. There is no one else I would trust with this sacred role.

I love you,
[Your Name]`,
  },
  {
    id: "wife-12",
    title: "The Life We Have Built Together",
    recipient: "wife",
    occasion: "reflection",
    tone: "grateful",
    length: "long",
    content: `My Love,

I was sitting on the porch tonight, looking at our house, our yard, our life. And I thought about all the years that went into building this.

I remember our first apartment. The one with the broken dishwasher and the neighbor who played music too loud. We had nothing — a hand-me-down couch, a wobbly table, a mattress on the floor. But we had each other, and that was enough.

Now we have a home. A real home. Not because of the square footage or the nice furniture, but because of the life we have filled it with. The family dinners. The holiday traditions. The tears and the laughter and the thousands of ordinary moments that make up a life.

We built this together. Every brick, every memory, every choice. And I would build it all again, exactly the same way, just to end up here with you.

Thank you for building this life with me.

Yours, in gratitude,
[Your Name]`,
  },
  {
    id: "wife-13",
    title: "The Beauty I See In You Every Day",
    recipient: "wife",
    occasion: "romantic",
    tone: "poetic",
    length: "medium",
    content: `My Beautiful Wife,

I see beauty in you every day. Not the kind that fades with age, but the kind that deepens. The kind that has nothing to do with what the world considers beautiful and everything to do with who you are.

I see beauty in the way you greet the morning, even when you have not had enough sleep. I see beauty in the way you move through your day, handling each task with grace. I see beauty in the way you listen, really listen, when someone is speaking.

I see beauty in your hands — the hands that have held mine through joy and sorrow. I see beauty in your eyes — the eyes that have seen me at my worst and still look at me with love. I see beauty in your smile — the smile that still makes my heart skip after all these years.

You grow more beautiful with every passing day. Not despite the years, but because of them.

I love you,
[Your Name]`,
  },
  {
    id: "wife-14",
    title: "When Life Gets Hard",
    recipient: "wife",
    occasion: "supportive",
    tone: "comforting",
    length: "medium",
    content: `My Love,

When life gets hard — and it will, because that is the nature of life — I want you to remember something.

You are not alone.

I am here. In the trenches with you. Holding your hand through every difficulty. When you feel like you cannot take another step, lean on me. I am strong enough for both of us.

When you doubt yourself, I will remind you of your strength. When you feel lost, I will help you find your way. When you are tired, I will carry you.

That is what marriage means. It means having someone who will not abandon you when things get hard. It means having a partner who shows up, every time, no matter what.

I will always show up for you. Always.

I love you,
[Your Name]`,
  },
  {
    id: "wife-15",
    title: "The Secret To Our Long Marriage",
    recipient: "wife",
    occasion: "anniversary",
    tone: "reflective",
    length: "medium",
    content: `My Love,

People ask me the secret to our long marriage. They want a simple answer, something they can apply to their own relationships.

But there is no secret. Or maybe the secret is that there is no secret.

We have stayed together because we chose to. Every day, we choose each other. On the easy days and the hard days. On the days when love feels effortless and the days when it takes work.

We have stayed together because we forgive quickly and hold grudges lightly. Because we laugh more than we argue. Because we give each other space to be individuals while remaining committed to being a team.

We have stayed together because we never stopped dating each other. Because we still say please and thank you. Because we still look at each other with appreciation, not assumption.

That is the secret. There is no secret. Just love. Just choice. Just two people who refuse to give up on each other.

I love you,
[Your Name]`,
  },
  {
    id: "wife-16",
    title: "The Comfort Of Coming Home To You",
    recipient: "wife",
    occasion: "just because",
    tone: "tender",
    length: "short",
    content: `My Love,

Coming home to you is the best part of my day.

It does not matter how hard the day was, how tired I am, or how much stress I am carrying. The moment I walk through the door and see you, everything else fades away.

You ask me about my day. You listen. You make me feel heard. You make me feel like I matter.

There is no place I would rather be than here, with you.

Thank you for being my home.

I love you,
[Your Name]`,
  },
  {
    id: "wife-17",
    title: "The Woman Who Knows Me Best",
    recipient: "wife",
    occasion: "reflection",
    tone: "heartfelt",
    length: "medium",
    content: `My Love,

You know me better than anyone ever has.

You know my moods before I do. You can tell from the way I walk through the door what kind of day I have had. You know when I need to talk and when I need silence. You know the right thing to say to make me feel better.

You know my fears, the ones I have never admitted to anyone else. You know my dreams, even the ones that feel too big to speak aloud. You know the parts of myself that I keep hidden from the world.

And knowing all of that, you still love me. Not despite it, but including it.

Being known by you is one of the greatest gifts of my life.

I love you,
[Your Name]`,
  },
  {
    id: "wife-18",
    title: "The Years We Have Left",
    recipient: "wife",
    occasion: "future",
    tone: "romantic",
    length: "medium",
    content: `My Love,

I was thinking today about the years we have left. Not in a morbid way, but in a way that made me want to make every single one count.

We have already shared so many years. Some easy, some hard, all meaningful. And if we are lucky, we have many more ahead.

I want to fill those years with adventures and quiet evenings. With grand celebrations and ordinary Tuesdays. With growth and rest and everything in between.

I want to hold your hand through all of it. I want to be by your side for whatever comes.

The years we have left are a gift. And I want to spend every single one of them loving you.

I love you,
[Your Name]`,
  },
  {
    id: "wife-19",
    title: "The Way You Love Our Children",
    recipient: "wife",
    occasion: "family",
    tone: "proud",
    length: "medium",
    content: `My Love,

I have been watching you with our children. And I am in awe.

The way you are patient with them when they are difficult. The way you are present with them when you are exhausted. The way you teach them with kindness and discipline with love.

You are shaping human beings. You are molding hearts and minds. It is the most important work in the world, and you do it with grace.

Our children are lucky to have you as their mother. But no one is luckier than me, because I get to witness it every day.

Thank you for being the mother you are. Thank you for showing our children what love looks like.

I love you,
[Your Name]`,
  },
  {
    id: "wife-20",
    title: "The Dance We Shared In The Kitchen",
    recipient: "wife",
    occasion: "memory",
    tone: "nostalgic",
    length: "short",
    content: `My Love,

Remember the night we danced in the kitchen? There was no music playing. We were just washing dishes, and you started swaying, and I joined you.

We held each other and moved slowly, awkwardly, beautifully. The kitchen light was dim. The water was still running. And for those few minutes, we were the only two people in the world.

Those are the moments I treasure most. Not the planned romantic gestures, but the spontaneous ones. The ones that happen when we are not trying to be romantic, just being ourselves.

Thank you for dancing with me in the kitchen.

I love you,
[Your Name]`,
  },
  {
    id: "wife-21",
    title: "The Way You Fight For Us",
    recipient: "wife",
    occasion: "appreciation",
    tone: "grateful",
    length: "medium",
    content: `My Love,

I want to thank you for the way you fight for us.

Not against me — for us. You do not treat our disagreements as battles to win. You treat them as problems to solve together. You do not keep score. You do not bring up past mistakes. You focus on finding a way forward.

I know that sometimes it would be easier to walk away. Sometimes it would be simpler to let pride win. But you do not take the easy way. You take the way that leads back to us.

Thank you for fighting for our marriage. Thank you for not giving up when things get hard. Thank you for choosing us.

I love you,
[Your Name]`,
  },
  {
    id: "wife-22",
    title: "The Woman I Fell In Love With Vs. The Woman I Love Now",
    recipient: "wife",
    occasion: "reflection",
    tone: "romantic",
    length: "long",
    content: `My Love,

The woman I fell in love with and the woman I love now are both you. But they are different versions of you. And I love them differently.

The woman I fell in love with was full of possibility. She was mysterious and exciting. I did not know her yet, and discovering her was an adventure.

The woman I love now is full of reality. She is known and familiar. I know her moods, her habits, her fears, her joys. And I love her not despite knowing her, but because of it.

The woman I fell in love with could hide her flaws from me. The woman I love now cannot — and does not try to.

The woman I fell in love with made my heart race. The woman I love now makes my heart rest.

Both versions of you are beautiful. But the woman I love now — she is the one I will spend the rest of my life with. Because I do not just love her. I know her. And knowing her makes loving her so much deeper.

I love you,
[Your Name]`,
  },
  {
    id: "wife-23",
    title: "When You Are Having A Hard Day",
    recipient: "wife",
    occasion: "comfort",
    tone: "comforting",
    length: "medium",
    content: `My Love,

When you are having a hard day, I want you to come to me. Tell me about it, or do not. Cry, or do not. Let me hold you, or let me give you space.

Whatever you need, I am here.

I will not try to fix everything. I will not minimize your feelings. I will not tell you to look on the bright side. I will just be here, present and available, ready to support you in whatever way you need.

You do not have to be strong all the time. You do not have to have it all together. You are allowed to have hard days.

And on those days, I will be right here.

I love you,
[Your Name]`,
  },
  {
    id: "wife-24",
    title: "The Luxury Of Loving You",
    recipient: "wife",
    occasion: "romantic",
    tone: "elegant",
    length: "medium",
    content: `My Beloved Wife,

Loving you is a luxury I never take for granted.

Not in the material sense, but in the sense that loving you elevates everything. It turns the ordinary into the refined. It adds a layer of richness to life that I could never replicate.

Being married to you is like living in a beautiful piece of art. There is texture and depth and meaning in every corner. The way you move through the world, the way you carry yourself, the way you love — it is all exquisite.

I am a better man because I am your husband. I move through the world with more confidence, more purpose, more grace, because I have you to come home to.

Loving you is not just an emotion. It is a privilege.

Your devoted husband,
[Your Name]`,
  },
  {
    id: "wife-25",
    title: "The Promise I Made And Still Keep",
    recipient: "wife",
    occasion: "anniversary",
    tone: "heartfelt",
    length: "medium",
    content: `My Love,

On our wedding day, I made promises to you. Some of them I said out loud, in front of our loved ones. Others I whispered in my heart, just between me and God.

I promised to love you. I keep that promise every day.

I promised to honor you. I keep that promise when I speak of you with respect, when I consider your opinions, when I put your needs alongside my own.

I promised to cherish you. I keep that promise when I notice the little things, when I express gratitude, when I treat you as the gift you are.

I promised to be faithful. I keep that promise not just by staying true to you physically, but by guarding my heart for you emotionally.

I promised to stay. I keep that promise when things get hard and walking away would be easier.

Every day, I renew these promises. And every day, I mean them.

I love you,
[Your Name]`,
  },
  {
    id: "wife-26",
    title: "The Grateful Husband",
    recipient: "wife",
    occasion: "gratitude",
    tone: "grateful",
    length: "short",
    content: `My Beautiful Wife,

I am grateful for you today.

I am grateful for the coffee you made this morning. I am grateful for the way you kissed me goodbye. I am grateful for the life we share.

I do not say it enough, but I notice everything you do. The big things and the small things. The sacrifices and the kindnesses. The love you pour into our family every single day.

Thank you for being my wife. Thank you for choosing me.

I love you,
[Your Name]`,
  },
  {
    id: "wife-27",
    title: "The Partner I Can Count On",
    recipient: "wife",
    occasion: "appreciation",
    tone: "supportive",
    length: "medium",
    content: `My Love,

You are the partner I can count on. In every situation, every crisis, every decision — you are there.

When I need advice, you give it honestly. When I need support, you offer it freely. When I need space, you give it graciously. When I need you close, you hold me tight.

I never have to wonder if you have my back. I know you do. I never have to question whether you are on my side. I know you are.

That kind of certainty is rare. It is precious. It is one of the foundations of our marriage.

Thank you for being the partner I can count on. I hope you feel the same way about me.

I love you,
[Your Name]`,
  },
  {
    id: "wife-28",
    title: "The Adventure Of Growing Old",
    recipient: "wife",
    occasion: "future",
    tone: "poetic",
    length: "medium",
    content: `My Love,

Growing old with you is the greatest adventure I never knew I wanted.

When we were young, I thought adventure meant travel and excitement and new experiences. And we have had those. But the adventure of growing old is something else entirely.

It is discovering new layers of someone you thought you knew completely. It is watching your love deepen and change and become something richer. It is facing the challenges of aging together, holding hands through every doctor's appointment and every ache and pain.

It is looking at your face, wrinkled and gray, and seeing the most beautiful person in the world. It is knowing that every line tells a story we wrote together.

This adventure is not for the faint of heart. It requires patience and humor and grace. But there is no one I would rather take this journey with.

I love you,
[Your Name]`,
  },
  {
    id: "wife-29",
    title: "The Way You Make Our House A Home",
    recipient: "wife",
    occasion: "appreciation",
    tone: "tender",
    length: "short",
    content: `My Love,

You have a gift. You turn houses into homes.

It is not about the decor or the furniture. It is about the warmth you bring. The way you arrange things. The way you light candles. The way you make every space feel inviting.

But more than that, you are the home. Your presence is what makes our house feel like the place I want to be. Without you, it is just a building. With you, it is where I belong.

Thank you for making our house a home.

I love you,
[Your Name]`,
  },
  {
    id: "wife-30",
    title: "The Depths Of My Love For You",
    recipient: "wife",
    occasion: "soulmate",
    tone: "soulmate",
    length: "long",
    content: `My Beloved Wife,

I have been attempting to measure the depth of my love for you, and I have only just begun to fathom it.

My love for you is patient. It waits for you to be ready, to be open, to be vulnerable. It does not demand or rush.

My love for you is kind. It speaks to you with gentleness. It looks for ways to lift you up.

My love for you is loyal. It does not waver when tested. It does not look elsewhere for fulfillment.

My love for you is committed. It stays when staying is hard. It fights for our marriage when fighting is exhausting.

My love for you is grateful. It does not take you for granted. It thanks you for being mine.

I have been attempting to measure the depth of my love for you. And I have come to realize it is immeasurable. It simply is. Vast and deep and ever-present.

You are my soulmate. My partner. My wife. My everything.

I love you,
[Your Name]`,
  },
  {
    id: "wife-31",
    title: "The Night You Held Me",
    recipient: "wife",
    occasion: "memory",
    tone: "emotional",
    length: "medium",
    content: `My Love,

Do you remember the night you held me? I had received terrible news. Someone I loved had died. And I was shattered.

You did not say much. You did not try to cheer me up or distract me. You just held me. You let me cry on your shoulder until I had no tears left. You stroked my hair and whispered that you were there.

I fell asleep in your arms that night, exhausted from grief and comforted by your presence. When I woke up, you were still there. You had not moved all night.

That night, I understood something profound about our marriage. You are not just my wife in the good times. You are my partner in the hard times too. When I am weak, you are my strength.

Thank you for holding me through the darkness.

I love you,
[Your Name]`,
  },
  {
    id: "wife-32",
    title: "The Light You Bring To My Life",
    recipient: "wife",
    occasion: "romantic",
    tone: "passionate",
    length: "medium",
    content: `My Darling Wife,

You bring light to my life. Not the metaphorical kind, though that too. But actual light.

When you walk into a room, it feels brighter. Your smile is radiant. Your energy is warm. People are drawn to you because you emit something that makes them feel good.

I am no exception. I am drawn to you, now more than ever. Your light is what guides me home. Your light is what I seek when I am lost.

Do not ever dim your light for anyone. Not for the world, and not for me. Your light is one of the most beautiful things about you.

Thank you for shining.

I love you,
[Your Name]`,
  },
  {
    id: "wife-33",
    title: "The Shoulder You Lean On",
    recipient: "wife",
    occasion: "supportive",
    tone: "supportive",
    length: "short",
    content: `My Love,

I want you to know that my shoulder is always here for you. To lean on. To cry on. To rest on.

You spend so much of your time taking care of everyone else. Our children, our home, our family, our friends. You give so much of yourself.

But who takes care of you? I do. Or at least, I want to.

So lean on me. Let me carry some of the weight. Let me be strong when you are tired. Let me be the one who takes care of you for a change.

You deserve to be taken care of too.

I love you,
[Your Name]`,
  },
  {
    id: "wife-34",
    title: "The Years That Felt Like Days",
    recipient: "wife",
    occasion: "anniversary",
    tone: "nostalgic",
    length: "medium",
    content: `My Love,

It is our anniversary again. And I cannot believe how fast the time has gone.

It feels like just yesterday we were saying our vows. I remember the nervous excitement. The way my hands trembled as I put the ring on your finger. The way you looked at me with tears in your eyes.

And yet, it also feels like a lifetime ago. We have lived so much since then. We have grown so much since then. The two people who stood at that altar are not the same people we are today.

The years have felt like days. But the depth of our love feels like centuries.

Thank you for every year. Thank you for every day. Thank you for every moment.

I love you,
[Your Name]`,
  },
  {
    id: "wife-35",
    title: "The Heart Of Our Family",
    recipient: "wife",
    occasion: "family",
    tone: "proud",
    length: "medium",
    content: `My Love,

You are the heart of our family.

You are the one who keeps us connected. You remember birthdays and anniversaries. You plan gatherings and maintain traditions. You are the glue that holds us all together.

I know that this role often goes unnoticed. I know that the work you do to keep our family functioning is invisible to most people. But I see it. And I appreciate it.

Our family would not be what it is without you. You set the tone. You create the warmth. You make us feel like a family, not just a group of people living under the same roof.

Thank you for being our heart.

I love you,
[Your Name]`,
  },
  {
    id: "wife-36",
    title: "The Woman Who Stands Beside Me",
    recipient: "wife",
    occasion: "partnership",
    tone: "grateful",
    length: "long",
    content: `My Beautiful Wife,

You are the woman who stands beside me. Not behind me, not in front of me, but beside me. As an equal. As a partner.

We have faced so much together. Financial struggles. Health scares. Family challenges. Professional setbacks. And through all of it, you have stood beside me.

You have never made me feel like our struggles were my fault. You have never blamed me for things beyond my control. You have shouldered your share of the burden and never once complained.

When I succeeded, you celebrated with genuine joy. When I failed, you picked me up without a hint of I told you so. You have been my partner in the truest sense of the word.

I do not know how I got lucky enough to have you. But I am grateful every single day that I do.

Thank you for standing beside me.

I love you,
[Your Name]`,
  },
  {
    id: "wife-37",
    title: "The Silence We Share",
    recipient: "wife",
    occasion: "reflection",
    tone: "tender",
    length: "short",
    content: `My Love,

Our silence speaks volumes.

We can sit together without saying a word, and I feel completely connected to you. We can be in different rooms, doing different things, and I still feel your presence.

Our love does not require constant conversation. It exists in the spaces between words. In the comfortable silence of a shared morning. In the peaceful quiet of falling asleep together.

Thank you for being someone I can be silent with.

I love you,
[Your Name]`,
  },
  {
    id: "wife-38",
    title: "The Strength You Give Me",
    recipient: "wife",
    occasion: "supportive",
    tone: "emotional",
    length: "medium",
    content: `My Love,

You give me strength. I do not know if you realize that.

When I am facing something difficult, I think of you. I think of how hard you have worked. I think of the challenges you have overcome. And I find the courage to keep going.

You make me want to be the best version of myself. Not because you demand it, but because you inspire it. Your strength calls forth my strength.

I hope I give you strength too. I hope that when you face hard things, you feel me beside you, supporting you, believing in you.

Together, we are stronger than we could ever be apart.

I love you,
[Your Name]`,
  },
  {
    id: "wife-39",
    title: "The Grace You Extend",
    recipient: "wife",
    occasion: "gratitude",
    tone: "grateful",
    length: "medium",
    content: `My Love,

You extend grace to me in ways I do not deserve.

When I am grumpy, you are patient. When I forget something important, you are understanding. When I fail, you are forgiving. You do not hold my mistakes over my head. You do not keep a tally of my shortcomings.

You give me the benefit of the doubt. You assume the best of me, even when I have not shown my best.

This grace you extend is one of the greatest gifts you give me. It makes me want to be worthy of it. It makes me want to extend the same grace to you.

Thank you for being gracious with me.

I love you,
[Your Name]`,
  },
  {
    id: "wife-40",
    title: "The Love That Will Never End",
    recipient: "wife",
    occasion: "soulmate",
    tone: "soulmate",
    length: "long",
    content: `My Beloved Wife,

I have something to tell you. Something I want you to remember, especially on the days when you doubt.

My love for you will never end.

It will not end when we have disagreements. It will not end when we grow older. It will not end when our bodies change and fail us. It will not end when life gets hard and we struggle to find our way.

My love for you is not conditional. It is not based on how you look or what you achieve or how easy our relationship is at any given moment.

My love for you is a choice I made and continue to make. It is a commitment that I renew every single day.

You are my wife. You are my partner. You are my soulmate. And I will love you until my last breath and beyond.

This is not a promise I make lightly. It is a promise I make with my whole heart.

I love you. Forever.

Your husband,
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

Your strength is not loud or showy. It is quiet and steady, like the foundation of a house that bears the weight of everything above it without complaint. You simply are strong, day after day.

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

Thank you for being my partner in household responsibilities. You do not keep score. You simply step in wherever you are needed.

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

I remember times when I have come home completely drained, carrying the weight of the world on my shoulders. And you have been there, waiting with open arms. In your arms, the burdens feel lighter.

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

You are my best friend. The person I want to tell everything to. The first person I turn to when something happens.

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
  {
    id: "hus-11",
    title: "The Father You Are To Our Children",
    recipient: "husband",
    occasion: "family",
    tone: "proud",
    length: "long",
    content: `My Love,

I have been watching you with our children. And my heart is so full I can barely contain it.

You are the father I always knew you would be. Patient when they are difficult. Present when they need you. Playful when they want to have fun. Firm when they need boundaries.

I watch you teach them things — how to ride a bike, how to tie their shoes, how to be kind to others. I watch you listen to their stories, even the ones that go on forever. I watch you kiss their scraped knees and tell them they are brave.

You are shaping them into the people they will become. And you are doing an incredible job.

Our children are lucky to have you. But no one is luckier than me, because I get to witness the beautiful father you are every single day.

Thank you for being the father our children deserve.

I love you,
[Your Name]`,
  },
  {
    id: "hus-12",
    title: "The Way You Make Me Feel Beautiful",
    recipient: "husband",
    occasion: "romantic",
    tone: "passionate",
    length: "medium",
    content: `My Husband,

You make me feel beautiful. Even on days when I do not feel beautiful at all.

You look at me with such warmth, such desire, such appreciation. You touch me like I am something precious. You tell me I am beautiful, and somehow, coming from you, I believe it.

You have never made me feel self-conscious about my body. You have never compared me to anyone else. You have loved every version of me — the young version, the version that carried our children, the version that has aged alongside you.

You make me feel beautiful not just with your words, but with the way you love me. Thank you for that gift.

I love you,
[Your Name]`,
  },
  {
    id: "hus-13",
    title: "The Rock Of Our Family",
    recipient: "husband",
    occasion: "appreciation",
    tone: "grateful",
    length: "medium",
    content: `My Love,

You are the rock of our family. The steady foundation that everything else is built on.

When things get chaotic, you remain calm. When we face uncertainty, you provide stability. When we feel scared, you make us feel safe.

You do not waver. You do not panic. You face every challenge with a quiet confidence that reassures everyone around you.

I know that being the rock is not always easy. It means carrying weight that others do not see. It means staying strong even when you do not feel strong.

But please know that you do not have to be the rock all the time. You can lean on me too. You can be vulnerable with me. You do not have to carry it all alone.

Thank you for being our rock. I love you.

Yours,
[Your Name]`,
  },
  {
    id: "hus-14",
    title: "The Dreams We Share",
    recipient: "husband",
    occasion: "future",
    tone: "dreamy",
    length: "long",
    content: `My Dearest Husband,

I was thinking tonight about all the dreams we share. The ones we have talked about and the ones we have only hinted at.

We dream of travel. Of seeing the northern lights together, of walking through ancient cities, of watching sunsets from places we have only seen in photos.

We dream of a home. Not just a house, but a place filled with love and laughter. A garden we will tend together. A porch where we will sit in our old age.

We dream of our children's futures. Of watching them grow, succeed, find their own happiness. Of being grandparents someday.

We dream of each other. Of growing old together, of still holding hands after decades of marriage, of a love that continues to deepen.

Our dreams are woven together. They are not separate — his and hers. They are ours. And that is one of the most beautiful things about our marriage.

I cannot wait to watch our dreams become reality. One by one. Together.

I love you,
[Your Name]`,
  },
  {
    id: "hus-15",
    title: "The Man Who Works So Hard",
    recipient: "husband",
    occasion: "appreciation",
    tone: "grateful",
    length: "medium",
    content: `My Love,

I see how hard you work. I see the early mornings and the late nights. I see the stress you carry and the pressure you manage.

You work hard not because you love your job — though I hope you do — but because you love us. You provide for our family. You give us the life we have.

I want you to know that your hard work does not go unnoticed. I see it. Our children see it. And we are so grateful.

But I also want you to know that you are more than your work. Your value is not in what you produce or earn. Your value is in who you are — a kind, loving, wonderful husband and father.

Thank you for working so hard for us. But please take care of yourself too.

I love you,
[Your Name]`,
  },
  {
    id: "hus-16",
    title: "The Way You Hold Me When I Am Sad",
    recipient: "husband",
    occasion: "comfort",
    tone: "emotional",
    length: "medium",
    content: `My Husband,

You have a way of holding me when I am sad that makes everything better.

You do not try to fix it. You do not tell me to cheer up. You do not offer solutions or advice. You just hold me.

You wrap your arms around me and let me fall apart. You stroke my hair. You let me cry. You wait patiently until I am ready to come out of your embrace.

That is love. Not the fixing. The being there.

Thank you for not being afraid of my sadness. Thank you for holding space for my tears. Thank you for loving me through every emotion.

I love you,
[Your Name]`,
  },
  {
    id: "hus-17",
    title: "The Adventure Of Marriage",
    recipient: "husband",
    occasion: "reflection",
    tone: "reflective",
    length: "long",
    content: `My Love,

Marriage is an adventure. And I am so grateful to be on this adventure with you.

It is not always easy. There are moments of frustration and misunderstanding. There are times when we disagree, when we hurt each other, when we struggle to find common ground.

But there are also moments of profound connection. Of laughing until we cannot breathe. Of looking at each other across a room and feeling overwhelming love. Of realizing, again and again, that we chose the right person.

This adventure has taken us to unexpected places. We have faced things we never anticipated. We have grown in ways we could not have predicted.

And through it all, we have been together. Holding hands. Figuring it out. Choosing each other.

That is what makes this adventure beautiful. Not that it is easy, but that we are in it together.

Thank you for being my partner in this adventure called marriage.

I love you,
[Your Name]`,
  },
  {
    id: "hus-18",
    title: "The Way You Listen",
    recipient: "husband",
    occasion: "appreciation",
    tone: "tender",
    length: "short",
    content: `My Love,

You are a good listener. I do not say that enough.

When I talk to you, you actually hear me. You put down your phone. You look at me. You ask questions. You remember what I said later.

In a world where everyone is distracted, you give me your full attention. And that makes me feel valued.

Thank you for listening to me. Thank you for making me feel heard.

I love you,
[Your Name]`,
  },
  {
    id: "hus-19",
    title: "The Years That Made Us",
    recipient: "husband",
    occasion: "anniversary",
    tone: "nostalgic",
    length: "long",
    content: `My Dearest Husband,

On this anniversary, I find myself thinking about the years that made us.

The early years, when we were still learning each other. The middle years, when life got busy with careers and children and responsibilities. The recent years, when we have started to settle into a deeper, quieter love.

Each year has shaped us. Each challenge has strengthened us. Each joy has bonded us.

I think about the specific moments that changed us. The birth of our first child, when I looked at you and saw a father for the first time. The loss we experienced, when we held each other and learned to grieve together. The celebration of our biggest achievement, when your smile was the brightest in the room.

The years have not just passed. They have built us. They have carved us into the people we are today.

And I love who we have become.

Happy anniversary, my love.

Yours, through all the years,
[Your Name]`,
  },
  {
    id: "hus-20",
    title: "The Strength In Your Vulnerability",
    recipient: "husband",
    occasion: "emotional",
    tone: "emotional",
    length: "medium",
    content: `My Love,

I want to tell you something that might surprise you.

The moments when I have loved you the most are not the moments when you were strong. They are the moments when you were vulnerable.

The night you cried in my arms. The time you admitted you were scared. The day you told me you did not have all the answers.

In those moments, you were not the strong, capable man the world sees. You were just a human being, letting me see your soft underbelly. And I loved you more in those moments than ever before.

Your vulnerability does not make you weak. It makes you brave. It takes courage to let someone see you at your most raw.

Thank you for trusting me with your vulnerability. I will always protect it.

I love you,
[Your Name]`,
  },
  {
    id: "hus-21",
    title: "The Way You Love Me Unconditionally",
    recipient: "husband",
    occasion: "just because",
    tone: "heartfelt",
    length: "medium",
    content: `My Husband,

You love me unconditionally. I do not think I fully understood what that meant until I met you.

You love me when I am easy to love, and you love me when I am difficult. You love me when I am at my best, and you love me when I am at my worst. You love me when I succeed, and you love me when I fail.

Your love does not depend on my performance. It is not contingent on me being a certain way. It is just there, constant and unwavering.

That kind of love is rare. It is precious. It is one of the greatest gifts I have ever received.

Thank you for loving me without conditions. I hope I make you feel the same way.

I love you,
[Your Name]`,
  },
  {
    id: "hus-22",
    title: "The Home You Have Given Us",
    recipient: "husband",
    occasion: "gratitude",
    tone: "grateful",
    length: "medium",
    content: `My Love,

Thank you for the home you have given us.

I do not just mean the physical house — though I am grateful for that too. I mean the home you have helped create. The safe space where we can be ourselves. The warm environment where our children feel loved. The sanctuary where we can retreat from the world.

You have worked so hard to provide this home for us. You have sacrificed and labored and planned. And it shows.

Our home is beautiful. But it is not the walls or the furniture that make it so. It is the love that fills it. And that love comes from you.

Thank you for giving us this home.

I love you,
[Your Name]`,
  },
  {
    id: "hus-23",
    title: "The First Time I Saw You",
    recipient: "husband",
    occasion: "memory",
    tone: "nostalgic",
    length: "medium",
    content: `My Love,

I remember the first time I saw you. Not the first time we met, but the first time I truly saw you.

We had known each other for a while. But one day, something shifted. I was watching you across the room, and suddenly I saw you differently. I saw your kindness in the way you treated the person next to you. I saw your intelligence in the way you listened before speaking. I saw your beauty — not just your face, but the person you were.

In that moment, something clicked. I realized that you were not just another person in my life. You were someone special. Someone I wanted to know more deeply.

That moment changed everything. It was the beginning of us.

Thank you for being someone worth truly seeing.

I love you,
[Your Name]`,
  },
  {
    id: "hus-24",
    title: "The Way You Take Care Of Me",
    recipient: "husband",
    occasion: "appreciation",
    tone: "grateful",
    length: "medium",
    content: `My Love,

You take care of me. Not because I cannot take care of myself, but because you want to.

You bring me tea when I am cold. You remind me to eat when I am busy. You check on me when I am quiet. You anticipate my needs before I even express them.

You take care of me in big ways too. You support my dreams. You encourage my growth. You stand by me through challenges.

I never feel alone because I know you are there, looking out for me.

Thank you for taking care of me. I hope I take care of you just as well.

I love you,
[Your Name]`,
  },
  {
    id: "hus-25",
    title: "The Man Who Makes Me Brave",
    recipient: "husband",
    occasion: "inspirational",
    tone: "heartfelt",
    length: "medium",
    content: `My Husband,

You make me brave.

Before you, I was cautious. I stayed in my comfort zone. I avoided risks because I was afraid of failure.

But you have shown me that bravery is not the absence of fear. It is moving forward despite fear. And watching you face your own fears has given me the courage to face mine.

I have done things since meeting you that I never would have done alone. I have taken chances. I have spoken up. I have pursued dreams I was too scared to pursue.

Your belief in me has made me believe in myself. Your courage has inspired my own.

Thank you for making me brave.

I love you,
[Your Name]`,
  },
  {
    id: "hus-26",
    title: "The Shoulder I Can Always Lean On",
    recipient: "husband",
    occasion: "supportive",
    tone: "emotional",
    length: "short",
    content: `My Love,

Your shoulder is my favorite place to rest.

When I am tired, I lean on you. When I am sad, I cry on you. When I am overwhelmed, I let you carry some of the weight.

You never complain. You never make me feel like a burden. You simply adjust your stance to hold me up.

Thank you for being my shoulder. I hope I am as supportive to you as you are to me.

I love you,
[Your Name]`,
  },
  {
    id: "hus-27",
    title: "The Love That Grows Deeper Every Year",
    recipient: "husband",
    occasion: "anniversary",
    tone: "romantic",
    length: "long",
    content: `My Dearest Husband,

They say that love changes over time. And they are right. But what they do not tell you is that it changes for the better.

The love I have for you now is not the same love I had when we got married. It is deeper. It is richer. It is more complex.

The early love was exciting and passionate. It was the thrill of discovery. But this love — this love is something else entirely. It is the comfort of knowing you completely. It is the security of being known by you. It is the quiet joy of existing alongside you.

We do not have the frantic passion of new love anymore. But we have something better. We have a steady, enduring love that has been tested and proven.

I would not trade this love for anything. It is the most beautiful thing in my life.

Happy anniversary, my love.

Yours, with a love that deepens every year,
[Your Name]`,
  },
  {
    id: "hus-28",
    title: "The Humor You Bring To Our Life",
    recipient: "husband",
    occasion: "funny",
    tone: "playful",
    length: "short",
    content: `Hey Handsome,

You are funny. Like, really funny.

I love the way you make me laugh every single day. Even on the hard days, you manage to find something that makes me smile.

You have this quick wit that catches me off guard. You make silly faces to cheer me up. You turn ordinary moments into comedy gold.

Our home is filled with laughter because of you. And I would choose a lifetime of laughing with you over any other kind of happiness.

Keep being funny. It is one of my favorite things about you.

Love you,
[Your Name]`,
  },
  {
    id: "hus-29",
    title: "The Way You Make Sacrifices",
    recipient: "husband",
    occasion: "appreciation",
    tone: "grateful",
    length: "medium",
    content: `My Love,

I see the sacrifices you make. The ones you talk about and the ones you do not.

I see you put our needs before your own, time and time again. I see you give up things you want so that we can have what we need. I see you work harder, stay longer, give more, because you love us.

You do not complain about these sacrifices. You do not keep score. You do not remind me of what you have given up. You simply give, because that is who you are.

Your generosity humbles me. Your selflessness inspires me.

Thank you for every sacrifice, big and small. I notice them. And I am so grateful.

I love you,
[Your Name]`,
  },
  {
    id: "hus-30",
    title: "The Forever I Want With You",
    recipient: "husband",
    occasion: "soulmate",
    tone: "soulmate",
    length: "long",
    content: `My Beloved Husband,

I want forever with you. Not just the years we have left, but whatever comes after.

I want to be with you in this life and whatever comes next. I want to find you in every lifetime. I want to love you in every universe.

I know that sounds dramatic. But that is how I feel. You are not just my husband. You are my soulmate. The person I am meant to be with.

I believe that our souls chose each other before we were born. I believe that we have loved each other before, in other lives, other forms. And I believe that we will love each other again, after this life is over.

You are my forever. Not just until death do us part. But beyond that. Always.

Thank you for being my soulmate. Thank you for being my forever.

I love you,
[Your Name]`,
  },
  {
    id: "hus-31",
    title: "The Way You Fix Things",
    recipient: "husband",
    occasion: "appreciation",
    tone: "tender",
    length: "short",
    content: `My Love,

You fix things. Broken appliances, leaky faucets, wobbly chairs. But you also fix other things.

You fix bad days with your humor. You fix arguments with your humility. You fix my doubts with your reassurance. You fix my fears with your presence.

You have a gift for making things better. Not just physical things, but emotional things too.

Thank you for being a fixer. But more importantly, thank you for knowing that some things do not need to be fixed — they just need to be held.

I love you,
[Your Name]`,
  },
  {
    id: "hus-32",
    title: "The Gentle Giant",
    recipient: "husband",
    occasion: "just because",
    tone: "tender",
    length: "medium",
    content: `My Husband,

You are a gentle giant. Strong enough to lift the world, but gentle enough to hold a butterfly.

I love this about you. The way you can be so capable and yet so tender. The way you can handle the hardest tasks and then turn around and be so soft with me.

Your strength is not intimidating. It is comforting. Because I know you would never use it against me. You only use it to protect and provide.

You are the most gentle person I know. And I love you for it.

I love you,
[Your Name]`,
  },
  {
    id: "hus-33",
    title: "The Support You Give My Dreams",
    recipient: "husband",
    occasion: "inspirational",
    tone: "grateful",
    length: "medium",
    content: `My Love,

You support my dreams. Fully, enthusiastically, without reservation.

You never make me feel like my ambitions are silly or unimportant. You never make me choose between my dreams and our family. You encourage me to pursue what sets my soul on fire.

When I doubt myself, you remind me of my abilities. When I face obstacles, you help me find solutions. When I succeed, you celebrate as if it were your own victory.

Having a partner who believes in me has made all the difference. I have accomplished things I never would have without your support.

Thank you for being my biggest cheerleader. Thank you for helping me chase my dreams.

I love you,
[Your Name]`,
  },
  {
    id: "hus-34",
    title: "The Way You Show Love",
    recipient: "husband",
    occasion: "just because",
    tone: "heartfelt",
    length: "medium",
    content: `My Love,

You show love in so many ways. Through your actions, your words, your presence.

You show love by fixing my car before I even know something is wrong. You show love by listening to me talk about my day. You show love by making me laugh when I am stressed. You show love by holding my hand in public. You show love by being patient with my moods.

You may not always say the perfect thing. But you show me you love me, over and over, in a thousand small ways.

And I notice. I appreciate it. I love you back.

I love you,
[Your Name]`,
  },
  {
    id: "hus-35",
    title: "The Best Decision I Ever Made",
    recipient: "husband",
    occasion: "reflection",
    tone: "romantic",
    length: "long",
    content: `My Husband,

Marrying you was the best decision I ever made.

I have made many decisions in my life. Some good, some not so good. But the decision to marry you stands above all others.

I remember standing at that altar, looking into your eyes, and feeling so certain. I remember thinking that no matter what came our way, I would face it with you. And I have kept that promise.

Marrying you has brought me more joy than I could have imagined. It has given me a partner, a best friend, a lover. It has given me a family. It has given me a home.

Every day since our wedding, I have been grateful that I chose you. And I would choose you again, a thousand times over.

Thank you for being the best decision I ever made.

I love you,
[Your Name]`,
  },
  {
    id: "hus-36",
    title: "The Way You Protect Our Peace",
    recipient: "husband",
    occasion: "appreciation",
    tone: "grateful",
    length: "medium",
    content: `My Love,

You protect our peace. In a world that is chaotic and demanding, you guard our home from unnecessary stress.

You do not bring work stress home and let it spill into our family time. You shield me from things that would only worry me. You create boundaries that keep our marriage and family safe.

You understand that peace is precious. That it must be protected, not taken for granted.

Thank you for guarding our peace. Thank you for creating a home that feels calm and safe.

I love you,
[Your Name]`,
  },
  {
    id: "hus-37",
    title: "The Way You Make Ordinary Days Feel Special",
    recipient: "husband",
    occasion: "gratitude",
    tone: "playful",
    length: "short",
    content: `Hey You,

You make ordinary days feel special.

A trip to the grocery store becomes an adventure with you. A quiet Tuesday night feels like a date. A simple dinner turns into a memorable evening.

You do not need grand gestures to make life feel romantic. You just bring your wonderful self to every moment.

Thank you for making the ordinary extraordinary.

I love you,
[Your Name]`,
  },
  {
    id: "hus-38",
    title: "The Man I Will Love Forever",
    recipient: "husband",
    occasion: "soulmate",
    tone: "passionate",
    length: "long",
    content: `My Husband,

I will love you forever. Not just for the rest of my life, but beyond that.

I will love you when we are old and gray, when our hands are wrinkled and our steps are slow. I will love you when our children have grown and our house is quiet. I will love you when all that is left is us, sitting together, remembering.

I will love you through sickness and health, through abundance and want, through joy and sorrow. I will love you through every season, every change, every challenge.

I will love you not because it is easy — though it often is. I will love you because I choose to. Because you are worth it. Because a life without loving you is not a life I want to imagine.

You are my husband. My partner. My love. And I will love you forever.

Yours, for all time,
[Your Name]`,
  },
  {
    id: "hus-39",
    title: "The Way You Respect Me",
    recipient: "husband",
    occasion: "appreciation",
    tone: "grateful",
    length: "medium",
    content: `My Love,

You respect me. And I do not take that for granted.

You respect my opinions, even when you disagree. You respect my choices, even when you would choose differently. You respect my boundaries, without questioning them.

You speak to me with kindness, even in difficult conversations. You never belittle me or dismiss my feelings. You treat me as an equal, a partner, a teammate.

Respect is the foundation of our marriage. And you have built that foundation with care and intention.

Thank you for respecting me. It makes me feel safe, valued, and loved.

I love you,
[Your Name]`,
  },
  {
    id: "hus-40",
    title: "The Life I Get To Live With You",
    recipient: "husband",
    occasion: "gratitude",
    tone: "heartfelt",
    length: "long",
    content: `My Love,

I have been thinking about the life I get to live with you. And I am overwhelmed with gratitude.

I get to wake up next to you every morning. I get to share my thoughts, my dreams, my fears with you. I get to face challenges with you by my side. I get to celebrate victories with you cheering me on.

I get to build a home with you. I get to raise children with you. I get to grow old with you.

I get to love you. And I get to be loved by you.

This life — our life — is more beautiful than I ever imagined. Not because everything is perfect. But because we are in it together.

Thank you for this life. Thank you for choosing me to share it with.

I love you, today and always,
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
  {
    id: "long-11",
    title: "The Map Of Our Love",
    recipient: "partner",
    occasion: "reflection",
    tone: "poetic",
    length: "long",
    content: `My Love,

If our love were a map, it would show a journey unlike any other. It would trace the paths we have walked together — some smooth, some rocky, all meaningful.

There would be mountains we have climbed together. Challenges that seemed insurmountable until we faced them side by side. There would be valleys we have walked through. Dark times when we held each other and kept moving forward.

There would be rivers we have crossed. Transitions and changes that required us to adapt and grow. There would be oceans we have sailed. Expanses of time and experience that have tested and strengthened us.

There would be cities we have visited together. Moments of joy and celebration. There would be quiet country roads. Peaceful times of rest and contentment.

And at the center of this map, there would be a compass. Always pointing toward each other. Always guiding us home.

Our love is a journey. And I would not trade a single mile of it.

Yours, on this journey together,
[Your Name]`,
  },
  {
    id: "long-12",
    title: "The Letters I Never Sent",
    recipient: "partner",
    occasion: "reflection",
    tone: "nostalgic",
    length: "long",
    content: `My Love,

I have written you so many letters in my mind. Letters I never put to paper, never sent. They exist only in the space between my thoughts and my heart.

There was the letter I wrote on the day we met, when I did not know your name but knew I wanted to. There was the letter I wrote after our first kiss, when I could not sleep because I was replaying the moment over and over.

There was the letter I wrote during our first fight, when I was angry and hurt and not ready to forgive. There was the letter I wrote after we made up, when I realized that loving you meant choosing you even when it was hard.

There was the letter I wrote on the night I knew I loved you. The words poured out of me like a river that had been dammed too long.

I never sent those letters. But I am sending this one. To tell you that every unsent letter was practice for this moment. Every unwritten word was leading me here.

I love you. That is the only letter that matters.

Yours, finally sending the letter,
[Your Name]`,
  },
  {
    id: "long-13",
    title: "The Universe In Your Eyes",
    recipient: "partner",
    occasion: "romantic",
    tone: "poetic",
    length: "long",
    content: `My Love,

I have been thinking about the universe that exists in your eyes. Not a metaphor, but a truth. When I look into your eyes, I see galaxies. I see the light of stars that burned out millions of years ago. I see the darkness of space and the brightness of hope.

Your eyes hold the history of us. Every moment we have shared is reflected in them. The laughter, the tears, the quiet understanding.

Your eyes hold the present. Right now, in this moment, they are looking at me. And in them, I see love. I see acceptance. I see home.

Your eyes hold the future. I see the life we will build. The children we will raise. The adventures we will have. The old age we will share.

The universe is vast and mysterious. But it is not as vast or as mysterious as what I feel when I look into your eyes.

You are my universe. And I will spend my life exploring you.

Yours, lost in your eyes,
[Your Name]`,
  },
  {
    id: "long-14",
    title: "The Day I Almost Lost You",
    recipient: "partner",
    occasion: "reflection",
    tone: "emotional",
    length: "long",
    content: `My Love,

I do not like to think about the day I almost lost you. It is a memory I keep locked away, only opening it when I need to remind myself of what is truly important.

It was not dramatic. There was no accident, no near-death experience. It was simpler and more terrifying than that. We drifted apart. We stopped communicating. We let pride and hurt build walls between us.

I remember the night I realized I might lose you. I was lying in bed, staring at the ceiling, and I felt this cold dread settle in my chest. The thought of a life without you was unbearable.

That night, I made a decision. I would fight for us. I would swallow my pride. I would say the words I was too scared to say.

And I did. And you met me halfway. And we found our way back.

I almost lost you. But I did not. And I will spend the rest of my life making sure I never come that close again.

You are worth fighting for. We are worth fighting for.

I love you,
[Your Name]`,
  },
  {
    id: "long-15",
    title: "The Love That Will Outlive Us",
    recipient: "partner",
    occasion: "soulmate",
    tone: "soulmate",
    length: "long",
    content: `My Beloved,

I have been thinking about the nature of love. About whether it ends when we do. And I have come to believe that true love does not end. It transforms.

The love we share will not die when we do. It will live on in the memories of those who knew us. It will live on in the children we raise, if we are blessed to have them. It will live on in the way we have changed each other.

I am not the same person I was before I loved you. Parts of you are woven into the fabric of who I am. Your kindness has made me kinder. Your patience has made me more patient. Your love has taught me how to love.

Those changes do not disappear when I do. They ripple outward, touching everyone I meet. And through those ripples, our love continues.

Our love will outlive us. It will echo through time in ways we cannot imagine.

That is the power of what we have. That is the gift you have given me.

I love you. In this life and whatever comes after.

Yours, eternally,
[Your Name]`,
  },
  {
    id: "long-16",
    title: "The Ordinary Days I Treasure Most",
    recipient: "partner",
    occasion: "gratitude",
    tone: "grateful",
    length: "long",
    content: `My Love,

Everyone talks about the big moments. The proposals, the weddings, the vacations, the holidays. And those are wonderful. But the moments I treasure most are the ordinary ones.

The Tuesday night when we ordered takeout and watched a movie we had both seen before. The rainy afternoon when we sat on the porch and did not say much of anything. The morning when we made breakfast together and danced in the kitchen to a song on the radio.

These are the moments that make up a life. Not the grand gestures, but the small, quiet, ordinary moments that no one else would think to remember.

I remember them. I treasure them. They are the foundation of our love.

Thank you for sharing the ordinary days with me. They are anything but ordinary because you are in them.

I love you,
[Your Name]`,
  },
  {
    id: "long-17",
    title: "The Courage To Love",
    recipient: "partner",
    occasion: "reflection",
    tone: "philosophical",
    length: "long",
    content: `My Love,

I have been thinking about the courage it takes to love. Real love. Not the infatuation that comes easily, but the deep, committed love that requires vulnerability and risk.

It takes courage to open your heart to someone, knowing they could break it. It takes courage to be vulnerable, knowing your weaknesses could be used against you. It takes courage to commit, knowing that the future is uncertain.

But you have shown me that the courage to love is worth it. Every risk, every vulnerability, every moment of uncertainty — it is all worth it for the depth of connection we share.

You have been brave in loving me. You have trusted me with your heart, and I have tried to be worthy of that trust. You have been vulnerable with me, and I have tried to be gentle with your vulnerability.

Thank you for being courageous enough to love me. I hope I have been courageous enough to love you the way you deserve.

I love you,
[Your Name]`,
  },
  {
    id: "long-18",
    title: "The Story Of How You Changed Me",
    recipient: "partner",
    occasion: "reflection",
    tone: "heartfelt",
    length: "long",
    content: `My Love,

I want to tell you the story of how you changed me. It is not a dramatic story. There is no single moment where everything shifted. It is a slow, beautiful accumulation of small changes.

You changed me the first time you listened without interrupting. You made me feel heard in a way I never had before.

You changed me when you forgave me for something I did not deserve to be forgiven for. You taught me that grace is real.

You changed me when you believed in me more than I believed in myself. You gave me the confidence to try.

You changed me when you challenged me. You pushed me to be better, to think deeper, to grow.

You changed me when you held me while I cried. You showed me that strength is not about never falling, but about having someone to help you up.

You changed me when you chose me, day after day, even when it was not easy. You showed me what commitment looks like.

I am who I am because of you. And I am grateful for every change you have inspired in me.

I love you,
[Your Name]`,
  },
  {
    id: "long-19",
    title: "The Promise I Made To Myself About You",
    recipient: "partner",
    occasion: "commitment",
    tone: "passionate",
    length: "long",
    content: `My Love,

I made a promise to myself about you. It was not a promise I said out loud. It was a quiet, internal vow that I made in the depths of my heart.

I promised myself that I would never take you for granted. That I would always appreciate the gift of your presence in my life.

I promised myself that I would always fight for us. That when things got hard, I would lean in, not pull away.

I promised myself that I would always be honest with you. Even when the truth was difficult. Even when it would be easier to hide.

I promised myself that I would always choose you. Not just on the easy days, but on the hard ones too.

I promised myself that I would love you with everything I have. Not holding back, not protecting myself, not keeping score.

I made this promise to myself because you are worth it. We are worth it.

And I intend to keep it for the rest of my life.

I love you,
[Your Name]`,
  },
  {
    id: "long-20",
    title: "The Last Love Letter I Will Ever Write",
    recipient: "partner",
    occasion: "soulmate",
    tone: "soulmate",
    length: "long",
    content: `My Beloved,

I have written you many love letters. Some I have given you, some I have kept to myself. But this is the last one I will ever write. Not because I will stop loving you — I could never do that. But because I have said everything I need to say.

I love you. Those two words contain everything. Every poem I could write, every song I could sing, every gesture I could make — they all come back to those two words.

I love you in the morning when your hair is messy and your eyes are barely open. I love you in the evening when we are tired and quiet. I love you in the middle of the night when the world is asleep and it is just us.

I love you when you are happy and when you are sad. When you are confident and when you are unsure. When you are at your best and when you are at your worst.

I love you not because you are perfect, but because you are perfectly you.

This is the last love letter I will ever write. Because from now on, I will not just write my love. I will live it. Every day. In every action. In every word.

I love you. That is all.

Yours, for the last time and forever,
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
  {
    id: "short-11",
    title: "You Are On My Mind",
    recipient: "partner",
    occasion: "just because",
    tone: "sweet",
    length: "short",
    content: `Hey,

Just a quick note to say you are on my mind. Not in a distracting way — in a warm, comforting way. Like background music that makes everything better.

I hope your day is going well. I hope you know how much you are loved.

That is all. Just wanted you to know.

Yours,
[Your Name]`,
  },
  {
    id: "short-12",
    title: "The Best Part Of My Day",
    recipient: "partner",
    occasion: "just because",
    tone: "cute",
    length: "short",
    content: `My Love,

Do you know what the best part of my day is? It is not the coffee or the sunset or any of those things people list.

It is you. Every time I get to see you, talk to you, or even just think about you.

You are the best part of every day.

I love you,
[Your Name]`,
  },
  {
    id: "short-13",
    title: "I Like Us",
    recipient: "partner",
    occasion: "cute",
    tone: "playful",
    length: "short",
    content: `Hey You,

I like us.

I like the way we fit together. I like the way we make each other laugh. I like the way we handle hard things. I like the way we celebrate good things.

I like the life we are building. I like the future we are creating.

I like us. A lot.

Just thought you should know.

Love you,
[Your Name]`,
  },
  {
    id: "short-14",
    title: "You Are Enough",
    recipient: "partner",
    occasion: "supportive",
    tone: "comforting",
    length: "short",
    content: `My Love,

In case no one has told you today: You are enough.

You are enough exactly as you are. You do not need to achieve more, be more, or do more to deserve love. You deserve it simply because you exist.

And I love you. Not for what you do, but for who you are.

Remember that.

Yours,
[Your Name]`,
  },
  {
    id: "short-15",
    title: "The Little Note",
    recipient: "partner",
    occasion: "just because",
    tone: "sweet",
    length: "short",
    content: `My Love,

This is a little note to tell you a big thing.

I love you.

That is all. Go back to whatever you were doing. Just know that somewhere, someone is smiling because you exist.

Yours,
[Your Name]`,
  },
  {
    id: "short-16",
    title: "You Are My Sunshine",
    recipient: "partner",
    occasion: "just because",
    tone: "cute",
    length: "short",
    content: `My Sunshine,

You are my sunshine. Not just on sunny days, but on rainy ones too. You brighten my darkest moments and warm my coldest days.

Thank you for being the light in my life.

I love you,
[Your Name]`,
  },
  {
    id: "short-17",
    title: "Missing You In The Middle Of The Day",
    recipient: "partner",
    occasion: "missing you",
    tone: "tender",
    length: "short",
    content: `My Love,

It is the middle of the day, and I am missing you.

Not in a sad way. In a way that makes me smile because I am lucky to have someone worth missing.

I hope you are having a good day. I hope you know I am thinking of you.

See you soon.

I love you,
[Your Name]`,
  },
  {
    id: "short-18",
    title: "Proud Of You",
    recipient: "partner",
    occasion: "proud",
    tone: "proud",
    length: "short",
    content: `Hey You,

I just wanted to say I am proud of you.

Proud of the person you are. Proud of the things you do. Proud of how you handle challenges. Proud of how you treat people.

You are amazing. And I am lucky to know you.

Keep being you.

Love,
[Your Name]`,
  },
  {
    id: "short-19",
    title: "The Reason I Smile",
    recipient: "partner",
    occasion: "just because",
    tone: "sweet",
    length: "short",
    content: `My Love,

People sometimes ask me why I am always smiling. They think it is because I am generally happy, which is true.

But the real reason is you. Knowing that you exist in the world makes me smile. Knowing that I get to love you makes me smile. Knowing that you love me back makes me smile even bigger.

You are the reason I smile.

I love you,
[Your Name]`,
  },
  {
    id: "short-20",
    title: "Good Things Come In Small Packages",
    recipient: "partner",
    occasion: "just because",
    tone: "playful",
    length: "short",
    content: `Hey You,

They say good things come in small packages. This is a small package. So it must be good.

Here is your good thing: I love you.

That is all. Enjoy your good thing.

Love,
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
  {
    id: "rom-11",
    title: "The Way You Say My Name",
    recipient: "partner",
    occasion: "romantic",
    tone: "tender",
    length: "medium",
    content: `My Love,

I love the way you say my name. It sounds different when you say it. Softer. More careful. Like you are holding something precious.

When other people say my name, it is just a word. But when you say it, it is a declaration. It is an invitation. It is a reminder that I am known and loved.

I love hearing you say my name in the morning, still sleepy and warm. I love hearing you say it across a crowded room, calling me to you. I love hearing you whisper it in the dark, when it is just us.

My name has never sounded as beautiful as it does when you say it.

Keep saying it. I will never get tired of hearing it.

I love you,
[Your Name]`,
  },
  {
    id: "rom-12",
    title: "The Night We Danced In The Rain",
    recipient: "partner",
    occasion: "memory",
    tone: "romantic",
    length: "medium",
    content: `My Love,

Remember the night we danced in the rain? We were walking home when the sky opened up. We could have run for shelter. We could have tried to stay dry.

Instead, you looked at me, laughed, and started dancing.

So I joined you. We danced in the middle of the empty street, rain pouring down on us, not caring who saw or what anyone thought. We were soaked and laughing and completely, utterly alive.

That night, I fell in love with you a little more. Not because of the romance of the moment, but because of your spirit. Your willingness to embrace the unexpected. Your ability to find joy in imperfection.

That is who you are. And I love you for it.

I love you,
[Your Name]`,
  },
  {
    id: "rom-13",
    title: "The Love That Keeps Growing",
    recipient: "partner",
    occasion: "anniversary",
    tone: "romantic",
    length: "medium",
    content: `My Love,

They say that love changes over time. And it does. But what they do not tell you is that it grows.

When we first fell in love, I thought I knew what love was. I was wrong. That was just the beginning. The seed.

Since then, our love has grown roots. Deep, strong roots that anchor us through every storm. It has grown branches that reach toward the sky, always stretching, always growing.

Our love is not the same as it was in the beginning. It is bigger. Deeper. More complex. More beautiful.

And it is still growing. Every day, we add something new. A memory. A lesson. A deeper understanding.

I cannot wait to see what our love becomes next.

I love you,
[Your Name]`,
  },
  {
    id: "rom-14",
    title: "The Way You Make My Heart Race",
    recipient: "partner",
    occasion: "romantic",
    tone: "passionate",
    length: "short",
    content: `My Love,

Even after all this time, you still make my heart race.

It happens when you walk into a room and I see you for the first time that day. It happens when you smile at me in a certain way. It happens when you touch me, casually, like my hand is the most natural place for yours to be.

I hope I never get used to you. I hope you always make my heart race.

I love you,
[Your Name]`,
  },
  {
    id: "rom-15",
    title: "The Most Beautiful Word",
    recipient: "partner",
    occasion: "romantic",
    tone: "romantic",
    length: "short",
    content: `My Love,

I have been thinking about the most beautiful word in the English language.

It is not love, though that is close. It is not forever or always or soulmate.

The most beautiful word is your name.

Because your name represents everything I love. It represents your smile, your laugh, your kindness. It represents the way you make me feel. It represents our future, our memories, our love.

Your name is the most beautiful word I know.

I love you,
[Your Name]`,
  },
  {
    id: "rom-16",
    title: "The Promise Of Tomorrow",
    recipient: "partner",
    occasion: "future",
    tone: "romantic",
    length: "medium",
    content: `My Love,

Tomorrow is full of promise. Not because of what might happen, but because I get to spend it with you.

Every tomorrow with you is a gift. Another day to love you. Another day to learn about you. Another day to build our life together.

I do not know what tomorrow will bring. But I know who I will be facing it with. And that makes everything possible.

Thank you for giving me a future worth looking forward to.

I love you,
[Your Name]`,
  },
  {
    id: "rom-17",
    title: "The Way You Complete Me",
    recipient: "partner",
    occasion: "soulmate",
    tone: "romantic",
    length: "medium",
    content: `My Love,

You complete me. Not in the cliché way that movies talk about. But in a real, tangible way.

Where I am impatient, you are patient. Where I am impulsive, you are thoughtful. Where I am chaotic, you are calm. You balance me in ways I did not know I needed.

But more than that, you complete the parts of me that were missing. The parts I did not even know were absent until you filled them.

You have made me whole. Not by fixing me, but by loving me. Not by changing me, but by accepting me.

You complete me. And I am so grateful.

I love you,
[Your Name]`,
  },
  {
    id: "rom-18",
    title: "The Love Letter I Never Thought I Would Write",
    recipient: "partner",
    occasion: "just because",
    tone: "romantic",
    length: "medium",
    content: `My Love,

I never thought I would write a love letter like this. I was not the romantic type. I did not believe in sweeping declarations or poetic confessions.

Then I met you.

You changed everything. You made me believe in love in a way I never had before. You made me want to write love letters, to declare my feelings, to be vulnerable and open.

You have transformed me into someone who believes in romance. Because being with you is romantic. Loving you is poetic. Sharing my life with you is the most beautiful thing I have ever experienced.

Thank you for making me a believer.

I love you,
[Your Name]`,
  },
  {
    id: "rom-19",
    title: "The Way You Kiss Me",
    recipient: "partner",
    occasion: "romantic",
    tone: "passionate",
    length: "short",
    content: `My Love,

The way you kiss me is my favorite thing.

Sometimes it is soft and gentle, a barely-there brush of lips. Sometimes it is deep and passionate, full of longing and desire. Sometimes it is quick, a peck before you leave the room.

Every kiss from you is a gift. Every kiss says something different. Every kiss reminds me that I am loved.

Keep kissing me. I will never get enough.

I love you,
[Your Name]`,
  },
  {
    id: "rom-20",
    title: "The Forever Kind Of Love",
    recipient: "partner",
    occasion: "soulmate",
    tone: "romantic",
    length: "long",
    content: `My Beloved,

What we have is the forever kind of love. I know that because I can feel it in my bones.

It is not the kind of love that fades when things get hard. It is not the kind of love that looks for an exit when the road gets rough. It is the kind of love that digs in, holds on, and refuses to let go.

It is the kind of love that grows deeper with time. That becomes richer with shared experience. That becomes more beautiful with every passing year.

It is the kind of love that people write songs about. That poets try to capture in words. That artists try to paint.

It is rare. It is precious. It is ours.

Thank you for giving me the forever kind of love.

Yours, forever and always,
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
  {
    id: "deep-11",
    title: "The Mathematics Of Us",
    recipient: "partner",
    occasion: "deep love",
    tone: "philosophical",
    length: "medium",
    content: `My Love,

I have been thinking about the mathematics of us. And I have discovered that our love does not follow ordinary rules.

One plus one does not equal two with us. It equals something greater. Something infinite.

Your strengths plus my weaknesses equal a complete whole. Your dreams plus my dreams equal a shared future. Your love plus my love equals something that multiplies, not just adds.

The mathematics of us is not about division or subtraction. It is about multiplication. About growth. About expansion.

We are better together than we could ever be apart. That is the simple, beautiful math of us.

I love you,
[Your Name]`,
  },
  {
    id: "deep-12",
    title: "The Gravity Of Your Love",
    recipient: "partner",
    occasion: "deep love",
    tone: "poetic",
    length: "medium",
    content: `My Love,

Your love has a gravitational pull. It draws me toward you, keeps me in orbit, holds me in place.

Like the planets around the sun, I am held by something invisible but powerful. I do not drift away because your love keeps me close.

Sometimes I feel the pull of other things — distractions, responsibilities, the noise of the world. But your gravity is stronger. It always brings me back.

You are my center. My constant. My sun.

And I will happily orbit you for the rest of my life.

I love you,
[Your Name]`,
  },
  {
    id: "deep-13",
    title: "The Layers Of Knowing You",
    recipient: "partner",
    occasion: "reflection",
    tone: "reflective",
    length: "medium",
    content: `My Love,

Knowing you is like peeling an onion. There are so many layers, and each one reveals something new.

The first layer is what the world sees. Your smile, your laugh, your kindness.

The next layer is what I see. Your fears, your hopes, your quiet moments.

The next layer is what only you know. The parts of yourself you keep hidden, the thoughts you do not share with anyone.

And there are layers beyond that. Depths I have not yet reached. Parts of you I have not yet discovered.

I will spend my life peeling back those layers. Not because I am trying to uncover something hidden, but because I want to know every part of you.

I love you, in every layer,
[Your Name]`,
  },
  {
    id: "deep-14",
    title: "The Still Point Of My Turning World",
    recipient: "partner",
    occasion: "reflection",
    tone: "poetic",
    length: "medium",
    content: `My Love,

In the chaos of life, you are the still point. The center around which everything else revolves.

The world spins with its demands and distractions. Deadlines, obligations, noise. But you remain constant. Calm. Centered.

When I am lost in the chaos, I look for you. And there you are, steady and sure, reminding me of what matters.

You are the still point of my turning world. And I am so grateful for your steadiness.

I love you,
[Your Name]`,
  },
  {
    id: "deep-15",
    title: "The Gift Of Being Known",
    recipient: "partner",
    occasion: "gratitude",
    tone: "heartfelt",
    length: "medium",
    content: `My Love,

Being known by you is the greatest gift of my life.

You know my moods before I do. You know what I need before I ask. You know the words that will comfort me, the silences that will heal me.

You know my flaws and love me anyway. You know my weaknesses and support me anyway. You know my fears and hold me anyway.

To be known so completely and loved so fully — that is a gift I will never take for granted.

Thank you for knowing me. And thank you for loving what you know.

I love you,
[Your Name]`,
  },
  {
    id: "deep-16",
    title: "The River Of Our Love",
    recipient: "partner",
    occasion: "reflection",
    tone: "poetic",
    length: "medium",
    content: `My Love,

Our love is like a river. It started as a small stream, tentative and new. We were not sure where it would flow or what it would encounter.

Over time, the stream grew. It became deeper, wider, stronger. It carved paths through obstacles. It found its way around barriers.

Sometimes the river is calm and peaceful. Sometimes it is wild and powerful. But it never stops flowing. It never dries up.

Our love, like a river, is alive. It moves. It changes. It adapts. But it always, always flows.

And I will follow this river wherever it takes me. As long as I am flowing with you.

I love you,
[Your Name]`,
  },
  {
    id: "deep-17",
    title: "The Fragility And Strength Of Love",
    recipient: "partner",
    occasion: "reflection",
    tone: "philosophical",
    length: "medium",
    content: `My Love,

Love is both fragile and strong. It is a paradox I have come to understand through loving you.

Love is fragile because it requires care. It can be damaged by neglect, broken by betrayal, weakened by indifference. It must be nurtured, protected, tended to.

But love is also incredibly strong. It can survive distance, time, and hardship. It can endure what seems unendurable. It can heal what seems broken.

Our love is both fragile and strong. We must handle it with care, but we can trust it to hold.

I promise to protect the fragility of our love and trust in its strength.

I love you,
[Your Name]`,
  },
  {
    id: "deep-18",
    title: "The Questions I Ask Myself",
    recipient: "partner",
    occasion: "reflection",
    tone: "philosophical",
    length: "medium",
    content: `My Love,

I ask myself questions about our love. Not because I doubt it, but because I want to understand it.

What makes our love different from any other? Is it the way we laugh together? The way we fight and forgive? The way we choose each other, day after day?

What makes our love last? Is it luck? Is it work? Is it something mysterious that I cannot name?

What makes our love beautiful? Is it the passion? The comfort? The way we have grown together?

I do not have answers to all these questions. But I do not need them. I only need to know that our love is real. And it is.

I love you,
[Your Name]`,
  },
  {
    id: "deep-19",
    title: "The Universe Expanding Inside Me",
    recipient: "partner",
    occasion: "deep love",
    tone: "poetic",
    length: "medium",
    content: `My Love,

Since I met you, there has been a universe expanding inside me. A cosmos of feelings, thoughts, and possibilities that did not exist before.

You are the Big Bang of my inner universe. The moment everything started. The catalyst for all the beauty that has grown since.

Stars have formed — moments of brilliance and joy. Planets have aligned — serendipitous moments that brought us closer. Galaxies have spiraled — the complex, beautiful patterns of our life together.

And the universe is still expanding. Every day, new stars are born. New discoveries are made. New wonders are revealed.

You are the center of my universe. And it is still expanding, because of you.

I love you,
[Your Name]`,
  },
  {
    id: "deep-20",
    title: "The Love That Sees",
    recipient: "partner",
    occasion: "deep love",
    tone: "heartfelt",
    length: "medium",
    content: `My Love,

There is a kind of love that only sees the surface. It loves the smile, the laugh, the easy moments.

But our love is different. Our love sees.

It sees the tired eyes after a long day. It sees the worry behind the brave face. It sees the effort behind the achievement. It sees the fear behind the anger.

Our love does not look away when things are hard. It leans in. It pays attention. It sees what others miss.

This kind of love is rare. It is precious. It is ours.

Thank you for seeing me. All of me. And loving what you see.

I love you,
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
  {
    id: "gm-11",
    title: "The Morning Coffee I Wish We Were Sharing",
    recipient: "partner",
    occasion: "good morning",
    tone: "dreamy",
    length: "short",
    content: `Good Morning, My Love,

I am sitting here with my coffee, wishing you were beside me. I imagine us sitting together, warm mugs in hand, not needing to say much.

Just being together. That is all I need.

I hope your coffee is perfect and your day is even better.

I love you,
[Your Name]`,
  },
  {
    id: "gm-12",
    title: "Wake Up, It Is A New Day",
    recipient: "partner",
    occasion: "good morning",
    tone: "motivational",
    length: "short",
    content: `Hey You,

Wake up. It is a new day. And you have so much to offer the world.

Today is full of possibilities. Opportunities to grow, to connect, to make a difference.

And through it all, remember: you are loved. You are capable. You are not alone.

Now get out there and make today amazing.

I love you,
[Your Name]`,
  },
  {
    id: "gm-13",
    title: "The Weekend Morning Letter",
    recipient: "partner",
    occasion: "good morning",
    tone: "playful",
    length: "short",
    content: `Good Morning, My Love,

It is the weekend. Which means we can be lazy together. No alarms. No rush. Just us.

I am looking forward to a day of doing nothing with you. Maybe we will make a big breakfast. Maybe we will stay in our pajamas until noon. Maybe we will go on an adventure.

Whatever we do, I am just happy to do it with you.

Love you,
[Your Name]`,
  },
  {
    id: "gm-14",
    title: "The Sunrise Reminded Me Of You",
    recipient: "partner",
    occasion: "good morning",
    tone: "romantic",
    length: "short",
    content: `My Love,

I woke up early today and caught the sunrise. The sky was painted in shades of pink and gold. It was beautiful.

But it was not as beautiful as you.

Everything beautiful reminds me of you. Sunrises, sunsets, flowers, stars. They are all pale imitations of your beauty.

Have a wonderful day, my love.

I love you,
[Your Name]`,
  },
  {
    id: "gm-15",
    title: "The Morning Prayer",
    recipient: "partner",
    occasion: "good morning",
    tone: "tender",
    length: "short",
    content: `My Love,

Every morning, I say a little prayer for you. I pray that you are safe. I pray that you are happy. I pray that you feel loved.

I pray that the day ahead brings you more joy than challenge. More peace than stress. More love than loneliness.

And I thank the universe for bringing you into my life.

Have a beautiful day.

I love you,
[Your Name]`,
  },
  {
    id: "gm-16",
    title: "The Morning After A Fight",
    recipient: "partner",
    occasion: "good morning",
    tone: "tender",
    length: "medium",
    content: `Good Morning, My Love,

I know yesterday was hard. We said things we did not mean. We let our emotions get the best of us.

But this morning, I want you to know that my love for you has not changed. It is still here, steady and strong.

I am sorry for my part in our argument. I value us more than being right.

Today is a new day. A chance to start fresh. I love you, and I am grateful for you.

Yours,
[Your Name]`,
  },
  {
    id: "gm-17",
    title: "The Early Bird Letter",
    recipient: "partner",
    occasion: "good morning",
    tone: "cute",
    length: "short",
    content: `Good Morning, My Love,

I am an early bird, and you are a night owl. But somehow, we make it work.

I love that I get to start my day thinking of you. And I love that you get to wake up to my messages.

We are proof that opposites attract. And I would not have it any other way.

Have a wonderful day. I love you.

Yours,
[Your Name]`,
  },
  {
    id: "gm-18",
    title: "The Day Ahead Is Bright",
    recipient: "partner",
    occasion: "good morning",
    tone: "motivational",
    length: "short",
    content: `Good Morning, My Love,

The day ahead is bright. Full of potential. Full of possibility.

I believe in you. I believe in your ability to handle whatever comes your way. I believe in your strength, your wisdom, your grace.

Go out there and shine. The world is lucky to have you.

I love you,
[Your Name]`,
  },
  {
    id: "gm-19",
    title: "The Simple Morning Greeting",
    recipient: "partner",
    occasion: "good morning",
    tone: "sweet",
    length: "short",
    content: `Good Morning.

Two simple words. But they carry so much.

They carry my love for you. My hope for your day. My gratitude for your presence in my life.

Good morning, my love. I hope today is as wonderful as you are.

I love you,
[Your Name]`,
  },
  {
    id: "gm-20",
    title: "The Morning I Wish I Was There",
    recipient: "partner",
    occasion: "good morning",
    tone: "romantic",
    length: "medium",
    content: `Good Morning, My Love,

I wish I was there with you this morning. I would bring you coffee in bed. I would kiss your forehead. I would hold you for a few extra minutes before the day started.

Since I cannot be there, I am sending my love across the distance. I hope you can feel it. I hope it wraps around you like a warm embrace.

You are the first thought of my day, every day. And I cannot wait until I can wake up next to you.

I love you,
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
  {
    id: "gn-11",
    title: "The Night Sky And You",
    recipient: "partner",
    occasion: "good night",
    tone: "dreamy",
    length: "short",
    content: `My Love,

The night sky is beautiful tonight. The moon is bright, and the stars are scattered across the darkness like diamonds.

But even the most beautiful night sky cannot compare to you.

I hope you sleep well. I hope you dream of beautiful things. I hope you wake up feeling rested and loved.

Good night, my love.

I love you,
[Your Name]`,
  },
  {
    id: "gn-12",
    title: "The Comfort Of Knowing You Are There",
    recipient: "partner",
    occasion: "good night",
    tone: "tender",
    length: "short",
    content: `My Love,

As I lay down to sleep, I find comfort in knowing that you are somewhere in this world. Breathing. Existing. Being you.

That knowledge brings me peace. It quiets my mind. It helps me rest.

Thank you for existing. Thank you for being you.

Sleep well, my love.

I love you,
[Your Name]`,
  },
  {
    id: "gn-13",
    title: "The Day In Review",
    recipient: "partner",
    occasion: "good night",
    tone: "grateful",
    length: "medium",
    content: `My Love,

As I review the day, I realize that the best moments all involved you.

The morning text that made me smile. The midday call that brightened my afternoon. The evening conversation that ended my day on a high note.

You are woven into the fabric of my day, making everything better just by being in it.

Thank you for today. I look forward to tomorrow with you.

Good night, my love.

I love you,
[Your Name]`,
  },
  {
    id: "gn-14",
    title: "The Bedtime Story I Would Tell You",
    recipient: "partner",
    occasion: "good night",
    tone: "playful",
    length: "short",
    content: `My Love,

If I were there with you, I would tell you a bedtime story. It would be about a prince and a princess who found each other against all odds. They faced dragons and storms and dark forests. But they always found their way back to each other.

Spoiler alert: they lived happily ever after.

Because that is what we are doing. Living our happily ever after, one day at a time.

Good night, my love. Sweet dreams.

I love you,
[Your Name]`,
  },
  {
    id: "gn-15",
    title: "The Promise Of Tomorrow",
    recipient: "partner",
    occasion: "good night",
    tone: "romantic",
    length: "short",
    content: `My Love,

As today ends, I am already looking forward to tomorrow.

Not because of anything specific that will happen. But because tomorrow is another day I get to love you.

Sleep well, my love. I will see you in the morning.

I love you,
[Your Name]`,
  },
  {
    id: "gn-16",
    title: "The Night You Are Far Away",
    recipient: "partner",
    occasion: "good night",
    tone: "emotional",
    length: "medium",
    content: `My Love,

The night feels longer when you are far away. The bed feels bigger. The silence feels louder.

But I take comfort in knowing that we are looking at the same moon. Breathing the same air. Sharing the same love.

Distance cannot diminish what we have. It only makes me appreciate you more.

Sleep well, my love. I will be dreaming of you.

I love you, across any distance,
[Your Name]`,
  },
  {
    id: "gn-17",
    title: "The Peaceful Night",
    recipient: "partner",
    occasion: "good night",
    tone: "tender",
    length: "short",
    content: `My Love,

The house is quiet. The world is still. And my heart is full of love for you.

There is something peaceful about the end of the day. A time to reflect, to be grateful, to rest.

I am grateful for you. I am grateful for us.

Sleep well, my love.

I love you,
[Your Name]`,
  },
  {
    id: "gn-18",
    title: "The Night I Hold You In My Heart",
    recipient: "partner",
    occasion: "good night",
    tone: "romantic",
    length: "short",
    content: `My Love,

I cannot hold you in my arms tonight. But I can hold you in my heart.

And I do. Always.

You are wrapped in my love, even from afar. You are safe in my heart, no matter where you are.

Sleep well, my love. I am holding you close, even if you cannot feel it.

I love you,
[Your Name]`,
  },
  {
    id: "gn-19",
    title: "The Grateful Goodnight",
    recipient: "partner",
    occasion: "good night",
    tone: "grateful",
    length: "short",
    content: `My Love,

Before I sleep, I want to say thank you.

Thank you for today. Thank you for being you. Thank you for loving me.

My heart is full of gratitude for you.

Sleep well, my love. I love you.

Yours,
[Your Name]`,
  },
  {
    id: "gn-20",
    title: "The Final Thought",
    recipient: "partner",
    occasion: "good night",
    tone: "tender",
    length: "short",
    content: `My Love,

This is my final thought before sleep: You.

Not the day's worries. Not tomorrow's to-do list. Just you.

You are the last thing on my mind, and the best thing in my life.

Good night, my love. I love you.

Yours,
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
  {
    id: "miss-11",
    title: "The Little Things I Miss Most",
    recipient: "partner",
    occasion: "missing you",
    tone: "tender",
    length: "medium",
    content: `My Love,

It is not the big things I miss most. It is the little things.

I miss the way you sigh when you are comfortable. I miss the sound of your keys in the door. I miss the way you say my name. I miss the warmth of your hand in mine.

I miss making you laugh. I miss watching you sleep. I miss the way you look at me across the room.

The big things are wonderful. But it is the little things that make up a life together. And I miss all of them.

Come back to me soon. I miss you.

I love you,
[Your Name]`,
  },
  {
    id: "miss-12",
    title: "The Song That Made Me Cry Today",
    recipient: "partner",
    occasion: "missing you",
    tone: "emotional",
    length: "medium",
    content: `My Love,

A song came on today, and it made me cry. It was not even a sad song. It was a love song. But it reminded me of you, and suddenly I was overwhelmed with missing you.

I miss you in a way that is both painful and beautiful. Painful because I want you here. Beautiful because it means I have someone worth missing.

I would rather miss you than not know you at all. I would rather feel this ache than feel nothing.

Missing you is the price I pay for loving you. And I would pay it a thousand times over.

I love you,
[Your Name]`,
  },
  {
    id: "miss-13",
    title: "The Letter I Write When I Cannot Sleep",
    recipient: "partner",
    occasion: "missing you",
    tone: "emotional",
    length: "medium",
    content: `My Love,

It is 2 AM, and I cannot sleep. My mind is full of you.

I am thinking about the last time we were together. The way you held me. The way you said goodbye. The way I watched you walk away and felt a piece of me go with you.

I am thinking about the next time we will be together. I am imagining it in vivid detail. The moment I see you. The way we will run to each other. The way everything will feel right again.

Until then, I will keep writing letters. I will keep loving you from afar. I will keep counting the days.

I love you. I miss you. I cannot wait to see you.

Yours, in the middle of the night,
[Your Name]`,
  },
  {
    id: "miss-14",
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
    id: "miss-15",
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
    id: "miss-16",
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
    id: "miss-17",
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
  {
    id: "miss-18",
    title: "The Day We Will Be Together Again",
    recipient: "partner",
    occasion: "long distance",
    tone: "hopeful",
    length: "medium",
    content: `My Love,

I have been thinking about the day we will be together again. Not just for a visit, but for good. The day when distance is no longer part of our story.

I imagine us in our home. Our real home, where we wake up together every morning and fall asleep together every night. Where we do not have to say goodbye. Where we do not have to count the days.

That day is coming. I believe it with my whole heart.

Until then, I will keep loving you from afar. I will keep counting down. I will keep believing.

That day will be worth every moment of waiting.

I love you,
[Your Name]`,
  },
  {
    id: "miss-19",
    title: "The Missing You Playlist",
    recipient: "partner",
    occasion: "missing you",
    tone: "tender",
    length: "short",
    content: `My Love,

I made a playlist of songs that remind me of you. Every song captures a different feeling. Some are happy, some are sad, all are about you.

I listen to it when I miss you. It makes me feel closer to you.

I will share it with you when I see you next. Until then, know that every song is a love letter to you.

I love you. I miss you.

Yours,
[Your Name]`,
  },
  {
    id: "miss-20",
    title: "The Promise I Make To You Across The Miles",
    recipient: "partner",
    occasion: "long distance",
    tone: "passionate",
    length: "long",
    content: `My Love,

I want to make you a promise. A promise that I will keep, no matter how many miles separate us.

I promise to be faithful. To you, to us, to the love we share. Distance will not weaken my commitment.

I promise to communicate. To share my days with you, to tell you when I am struggling, to celebrate with you when I am happy.

I promise to be patient. To trust the process, to believe in our future, to not let the distance discourage me.

I promise to love you. Not just today, but every day. Not just when it is easy, but when it is hard too.

I promise to count down the days until we are together. And when that day comes, I promise to hold you and never let go.

This is my promise to you, across the miles.

I love you,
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
  {
    id: "apol-11",
    title: "The Words I Should Have Said",
    recipient: "partner",
    occasion: "apology",
    tone: "remorseful",
    length: "medium",
    content: `My Love,

There are words I should have said. Words I held back because of pride, because of fear, because of stubbornness.

I should have said I am sorry sooner. I should have put my ego aside and thought about your feelings first.

I should have listened instead of defended. I should have tried to understand instead of trying to win.

I failed you. And I am sorry.

I am learning. I am growing. I am becoming the partner you deserve.

Please forgive me.

I love you,
[Your Name]`,
  },
  {
    id: "apol-12",
    title: "The Promise To Do Better",
    recipient: "partner",
    occasion: "apology",
    tone: "remorseful",
    length: "medium",
    content: `My Love,

I promise to do better.

I promise to think before I speak. To consider your feelings before my own. To choose kindness over being right.

I promise to listen more. To defend less. To understand before seeking to be understood.

I promise to be the partner you deserve. Not because I am perfect, but because I am committed to growth.

I love you. I am sorry. And I promise to do better.

Yours,
[Your Name]`,
  },
  {
    id: "apol-13",
    title: "The Apology From The Heart",
    recipient: "partner",
    occasion: "apology",
    tone: "emotional",
    length: "medium",
    content: `My Love,

This apology comes from the deepest part of my heart. It is not rehearsed. It is not calculated. It is raw and real.

I hurt you. And I am sorry.

I am sorry for the specific thing I did. But I am also sorry for the way it made you feel. For the doubt it may have planted. For the trust it may have damaged.

I cannot undo what happened. But I can promise to be better. I can promise to learn. I can promise to never let it happen again.

I love you. I am sorry. Please forgive me.

Yours,
[Your Name]`,
  },
  {
    id: "apol-14",
    title: "The Space You Need",
    recipient: "partner",
    occasion: "apology",
    tone: "remorseful",
    length: "medium",
    content: `My Love,

I know you may need space right now. And I want you to know that I respect that.

Take all the time you need. Process your feelings. Think about what you want.

I will be here when you are ready. I will not pressure you. I will not rush you.

But I want you to know that I am sorry. And when you are ready to talk, I will be here, ready to listen, ready to make things right.

I love you,
[Your Name]`,
  },
  {
    id: "apol-15",
    title: "The Love That Will Not Break",
    recipient: "partner",
    occasion: "apology",
    tone: "hopeful",
    length: "medium",
    content: `My Love,

I know we are going through a difficult time. I know I caused pain. But I also know that our love is strong enough to survive this.

Our love has survived challenges before. It has weathered storms and emerged stronger. This will be no different.

I am committed to doing the work. To rebuilding what was damaged. To becoming better.

Our love will not break. It will bend, it will stretch, it will be tested. But it will not break.

I believe in us. I hope you do too.

I love you,
[Your Name]`,
  },
  {
    id: "apol-16",
    title: "The Letter Of Regret",
    recipient: "partner",
    occasion: "apology",
    tone: "remorseful",
    length: "short",
    content: `My Love,

I regret what I did. I regret the pain I caused. I regret the trust I broke.

But I do not regret us. I do not regret loving you. I do not regret our relationship.

I am sorry for my actions. But I am grateful for your presence in my life.

I hope you can forgive me.

I love you,
[Your Name]`,
  },
  {
    id: "apol-17",
    title: "The Healing Begins With Sorry",
    recipient: "partner",
    occasion: "apology",
    tone: "hopeful",
    length: "short",
    content: `My Love,

Healing begins with honesty. And my honesty is this: I was wrong, and I am sorry.

Healing begins with accountability. And I take full responsibility for my actions.

Healing begins with love. And I love you more than anything.

I hope we can heal together.

I love you,
[Your Name]`,
  },
  {
    id: "apol-18",
    title: "The Apology You Deserve",
    recipient: "partner",
    occasion: "apology",
    tone: "remorseful",
    length: "medium",
    content: `My Love,

You deserve an apology. A real one. Not the kind that makes excuses or shifts blame. The kind that takes full responsibility.

So here it is: I am sorry.

I am sorry for what I did. I am sorry for how it made you feel. I am sorry for the pain I caused.

You deserve better. And I am committed to being better.

Please forgive me.

I love you,
[Your Name]`,
  },
  {
    id: "apol-19",
    title: "The Way Back To Each Other",
    recipient: "partner",
    occasion: "apology",
    tone: "hopeful",
    length: "medium",
    content: `My Love,

I believe we can find our way back to each other. The path may be difficult. It may take time. But I believe it exists.

I am willing to walk that path. I am willing to do the work. I am willing to be patient.

All I ask is that you walk with me. That you give me a chance to show you that I can be the partner you deserve.

I love you. I am sorry. And I am ready to find our way back.

Yours,
[Your Name]`,
  },
  {
    id: "apol-20",
    title: "The Love That Remains",
    recipient: "partner",
    occasion: "apology",
    tone: "emotional",
    length: "medium",
    content: `My Love,

Through all of this, one thing remains unchanged: my love for you.

I know I hurt you. I know I made mistakes. But my love for you has not wavered. It is still here, steady and strong.

I hope that my love can be part of the healing. I hope that you can feel it, even through the pain.

I love you. I am sorry. And I am here, ready to make things right.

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
  {
    id: "ann-11",
    title: "The Year In Review",
    recipient: "partner",
    occasion: "anniversary",
    tone: "reflective",
    length: "long",
    content: `My Love,

As I look back on this past year, I am amazed at everything we have been through together.

We celebrated victories. We navigated challenges. We grew as individuals and as a couple. We laughed, we cried, we loved.

This year had its hard moments. But we faced them together. And that made all the difference.

I am proud of us. Proud of what we have built. Proud of how we handle life together.

Happy anniversary, my love. Here is to another year of growing, loving, and building our beautiful life.

I love you,
[Your Name]`,
  },
  {
    id: "ann-12",
    title: "The Love That Grows",
    recipient: "partner",
    occasion: "anniversary",
    tone: "romantic",
    length: "medium",
    content: `My Love,

They say that love changes over time. And it does. But not in the way people think.

Our love has not faded. It has deepened. It has matured. It has become richer and more complex.

The early love was exciting, but this love is steady. The early love was passionate, but this love is profound.

I would not trade the love we have now for the love we had then. This love is better. It is real. It is ours.

Happy anniversary, my love.

I love you,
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

I am so grateful that you were born. Out of all the possibilities, out of all the moments in history, you came into this world. And because you did, my life became infinitely better.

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
  {
    id: "bday-11",
    title: "The Birthday Letter From Your Biggest Fan",
    recipient: "partner",
    occasion: "birthday",
    tone: "proud",
    length: "medium",
    content: `My Love,

On your birthday, I want you to know that I am your biggest fan.

I am proud of the person you are. Proud of how you handle challenges. Proud of how you treat people. Proud of the difference you make in the world.

You are remarkable. And I am so lucky to be the one who gets to celebrate you.

Happy birthday, my love.

Your biggest fan,
[Your Name]`,
  },
  {
    id: "bday-12",
    title: "The Birthday Adventure",
    recipient: "partner",
    occasion: "birthday",
    tone: "playful",
    length: "short",
    content: `Happy Birthday, My Love!

Today is your day. And I have plans. Cake, presents, and lots of celebrating.

But the best part of today is not the cake or the presents. It is you. Getting to spend another birthday with you is the greatest gift I could ask for.

Let us make this year the best one yet.

I love you,
[Your Name]`,
  },
  {
    id: "bday-13",
    title: "The Birthday Reflection",
    recipient: "partner",
    occasion: "birthday",
    tone: "reflective",
    length: "medium",
    content: `My Love,

On your birthday, I find myself reflecting on the year that has passed.

I think about the challenges you faced and overcame. The growth you experienced. The ways you became more yourself.

I think about the moments we shared. The laughter, the tears, the quiet evenings, the adventures.

I think about how much I love you. And how that love has grown over the past year.

Happy birthday, my love. I cannot wait to see what the next year brings.

I love you,
[Your Name]`,
  },
  {
    id: "bday-14",
    title: "The Birthday Promise",
    recipient: "partner",
    occasion: "birthday",
    tone: "romantic",
    length: "medium",
    content: `My Love,

On your birthday, I want to make you a promise.

I promise to make the next year of your life as beautiful as you have made mine.

I promise to support you, encourage you, and stand by you.

I promise to love you more with each passing day.

Happy birthday, my love. This next year is going to be our best one yet.

I love you,
[Your Name]`,
  },
  {
    id: "bday-15",
    title: "The Birthday Wish List",
    recipient: "partner",
    occasion: "birthday",
    tone: "cute",
    length: "short",
    content: `Happy Birthday, My Love!

I know you probably have a wish list of things you want for your birthday. But here is my wish list for you:

I wish you joy. I wish you peace. I wish you love. I wish you success. I wish you health. I wish you laughter.

And I wish you me. Because I am yours, today and always.

Happy birthday.

I love you,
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
  {
    id: "val-11",
    title: "The Valentine's Day Surprise",
    recipient: "partner",
    occasion: "valentine's day",
    tone: "playful",
    length: "short",
    content: `Happy Valentine's Day, My Love!

I have a surprise for you. But the surprise is not the gift I got you. The surprise is how much I love you.

It should not be a surprise, I know. I tell you all the time. But somehow, I feel like you still do not fully understand the depth of my love for you.

So here is your Valentine's Day surprise: I love you more than you will ever know.

Happy Valentine's Day.

I love you,
[Your Name]`,
  },
  {
    id: "val-12",
    title: "The Valentine's Day Promise",
    recipient: "partner",
    occasion: "valentine's day",
    tone: "romantic",
    length: "medium",
    content: `My Love,

On this Valentine's Day, I want to make you a promise.

I promise to love you not just today, but every day. I promise to cherish you not just on this holiday, but on every ordinary Tuesday.

I promise to be your Valentine not just when the world is celebrating love, but when no one is watching and it is just us.

You are my Valentine. Today, tomorrow, and always.

I love you,
[Your Name]`,
  },
  {
    id: "val-13",
    title: "The Valentine's Day Reflection",
    recipient: "partner",
    occasion: "valentine's day",
    tone: "reflective",
    length: "medium",
    content: `My Love,

Valentine's Day makes me reflect on what love really means.

It is not about the flowers or the chocolates or the fancy dinners. It is about the way you hold my hand when I am scared. The way you make me laugh when I am sad. The way you believe in me when I doubt myself.

Love is you. In every beautiful, complicated, wonderful way.

Happy Valentine's Day, my love.

I love you,
[Your Name]`,
  },
  {
    id: "val-14",
    title: "The Valentine's Day Love Note",
    recipient: "partner",
    occasion: "valentine's day",
    tone: "cute",
    length: "short",
    content: `Happy Valentine's Day!

I love you. That is all.

Okay, that is not all. I also love the way you snore. And the way you steal the blankets. And the way you always know exactly what to say.

But mostly, I just love you.

Happy Valentine's Day, my love.

Yours,
[Your Name]`,
  },
  {
    id: "val-15",
    title: "The Valentine's Day Letter From The Heart",
    recipient: "partner",
    occasion: "valentine's day",
    tone: "heartfelt",
    length: "long",
    content: `My Beloved,

On this Valentine's Day, I want to write you a letter from the deepest part of my heart.

I love you. Not because of what you do for me, but because of who you are. I love your heart, your mind, your spirit. I love the way you move through the world.

I am grateful for you. Grateful for your patience, your kindness, your love. Grateful for every moment we have shared.

I am committed to you. Committed to our love, our future, our life together.

You are my Valentine, my love, my everything. Today and always.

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
  {
    id: "ld-11",
    title: "The Letters We Exchange",
    recipient: "partner",
    occasion: "long distance",
    tone: "tender",
    length: "medium",
    content: `My Love,

I love the letters we exchange. They are more than just words on paper. They are pieces of our hearts, traveling across the miles to reach each other.

Every letter I receive from you is a treasure. I read them over and over, finding new meaning each time.

Every letter I send to you carries a piece of me with it. My love, my longing, my hope.

Our letters are proof that distance cannot silence love. They are our voices when we cannot speak. They are our embrace when we cannot touch.

Keep writing. I will keep reading. And one day, we will not need letters anymore because we will be together.

I love you,
[Your Name]`,
  },
  {
    id: "ld-12",
    title: "The Future That Awaits Us",
    recipient: "partner",
    occasion: "long distance",
    tone: "hopeful",
    length: "medium",
    content: `My Love,

I have been dreaming about the future that awaits us. A future where distance is just a memory. A future where we wake up together every morning.

I imagine our home. The way we will decorate it. The routines we will build. The life we will create.

I imagine the simple things. Cooking dinner together. Watching movies on the couch. Taking walks in the neighborhood.

These are the things that keep me going. The knowledge that this distance is temporary, but our future is forever.

I cannot wait to live that future with you.

I love you,
[Your Name]`,
  },
  {
    id: "ld-13",
    title: "The Strength Of Our Love",
    recipient: "partner",
    occasion: "long distance",
    tone: "emotional",
    length: "medium",
    content: `My Love,

Sometimes I marvel at the strength of our love. Most couples take their time together for granted. They do not know what it means to fight for every moment.

But we do. We know the value of every second we share. We know the cost of every mile between us.

And still, we choose this. We choose each other. We choose love over convenience, commitment over ease.

That takes strength. And we have it. Together.

I am so proud of us.

I love you,
[Your Name]`,
  },
  {
    id: "ld-14",
    title: "The Phone Call That Made My Day",
    recipient: "partner",
    occasion: "long distance",
    tone: "grateful",
    length: "short",
    content: `My Love,

Your phone call today made everything better.

Hearing your voice reminded me why I am doing this. Why I am enduring the distance. Why I am holding on.

Because you are worth it. Your voice is worth it. Your love is worth it.

Thank you for calling. Thank you for being you.

I love you,
[Your Name]`,
  },
  {
    id: "ld-15",
    title: "The Day We Close The Distance",
    recipient: "partner",
    occasion: "long distance",
    tone: "passionate",
    length: "long",
    content: `My Love,

I have been imagining the day we close the distance. The day when we no longer have to say goodbye.

I imagine us in our home, doing ordinary things. Making breakfast together. Arguing about what to watch on TV. Falling asleep in each other's arms.

I imagine never having to calculate time zones again. Never having to say \"I will see you in three months.\" Never having to hang up the phone and feel the silence.

That day is coming. I believe it with my whole heart.

And when it comes, I will hold you and never let go.

Until then, I will keep loving you across the miles.

I love you,
[Your Name]`,
  },
];

// ──────────────────────────────────────────────────
// FIRST LOVE LETTER
// ──────────────────────────────────────────────────

const firstLoveLetterArray: LoveLetter[] = [
  {
    id: "first-1",
    title: "Letter 1 — Sweet First Love Letter",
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
    title: "Letter 2 — Deep First Love Letter",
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
    title: "Letter 3 — First Love Letter to Your Girlfriend",
    recipient: "girlfriend",
    occasion: "first love letter",
    tone: "romantic",
    length: "medium",
    content: `My Dearest,

This is the first letter I have written to tell you just how much being with you means to me.

I love the kindness you show people and the way you make even an ordinary day feel brighter. I still think about [a memory you share], and it reminds me how lucky I feel to know you.

Thank you for being someone I can laugh with, talk to, and trust. I hope this is the first of many little letters reminding you that you are loved.

Yours,
[Your Name]`,
  },
  {
    id: "first-4",
    title: "Letter 4 — First Love Letter to Your Boyfriend",
    recipient: "boyfriend",
    occasion: "first love letter",
    tone: "nervous",
    length: "long",
    content: `Dear [His Name],

I have wanted to write you a letter since we started sharing so many little parts of our days. This is my first, and I hope it makes you smile.

I admire how genuine and kind you are. I look forward to our conversations, and even ordinary plans feel special when I get to make them with you.

Thank you for being yourself and for making this relationship feel like a place where I can be honest. I am excited for all the memories still ahead of us.

With love,
[Your Name]`,
  },
  {
    id: "first-5",
    title: "Letter 5 — First Love Letter to a Crush",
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
    title: "Letter 6 — Shy First Love Letter",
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
    title: "Letter 7 — First Love Confession Letter",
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
    title: "Letter 8 — First Love Letter to a Friend You Like",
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
    title: "Letter 9 — Vulnerable First Love Letter",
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
    title: "Letter 10 — Nervous First Love Letter",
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
  {
    id: "first-11",
    title: "Letter 11 — Short First Love Letter",
    recipient: "partner",
    occasion: "first love letter",
    tone: "sweet",
    length: "short",
    content: `Dear You,

This is the first step. The first step toward something I hope will be beautiful.

I like you. I think you are wonderful. And I would love to get to know you better.

That is all. Just wanted you to know.

Hopefully yours,
[Your Name]`,
  },
  {
    id: "first-12",
    title: "Letter 12 — First Love Letter Asking for a Chance",
    recipient: "partner",
    occasion: "first love letter",
    tone: "vulnerable",
    length: "medium",
    content: `To You,

This is the letter I was too scared to write. I have started it a dozen times and deleted it. I have talked myself out of sending it more times than I can count.

But here it is. The truth.

I think about you. More than I should. More than is probably normal.

And I have realized that I would rather know the truth than wonder what if.

So here is my truth: I have feelings for you. And I would love to see where this could go.

Yours, finally brave enough,
[Your Name]`,
  },
  {
    id: "first-13",
    title: "Letter 13 — Simple First Love Letter",
    recipient: "partner",
    occasion: "first love letter",
    tone: "romantic",
    length: "short",
    content: `Dear You,

This is the beginning. The beginning of something I hope will be wonderful.

I like you. I think you are amazing. And I would love to explore this connection with you.

That is all. The rest is up to you.

Yours,
[Your Name]`,
  },
  {
    id: "first-14",
    title: "Letter 14 — First Love Letter to Confess Your Feelings",
    recipient: "partner",
    occasion: "first love letter",
    tone: "nervous",
    length: "medium",
    content: `To You,

I have a confession to make.

I have been pretending that I do not have feelings for you. I have been telling myself that we are just friends. I have been ignoring the way my heart races when you walk into the room.

But I cannot pretend anymore.

I like you. I really, truly like you. And I needed you to know.

I hope this does not change things between us. But if it does, I hope it changes them for the better.

Yours, honestly,
[Your Name]`,
  },
  {
    id: "first-15",
    title: "Letter 15 — Hopeful First Love Letter",
    recipient: "partner",
    occasion: "first love letter",
    tone: "sweet",
    length: "short",
    content: `Dear You,

I am writing this letter with hope in my heart. Hope that you feel the same way. Hope that this is the beginning of something beautiful.

I like you. I think you are wonderful. And I would love to get to know you better.

I hope you give me a chance.

Yours, hopefully,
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
  {
    id: "prop-11",
    title: "The Proposal Letter",
    recipient: "partner",
    occasion: "proposal",
    tone: "romantic",
    length: "medium",
    content: `My Love,

I have a question for you. It is the most important question I will ever ask.

Will you marry me?

I have thought about this moment for so long. I have imagined every detail. But the only detail that matters is your answer.

I love you. I want to spend my life with you. I want to be your partner, your husband/wife, your everything.

Please say yes.

Yours, waiting for your answer,
[Your Name]`,
  },
  {
    id: "prop-12",
    title: "The Forever Question",
    recipient: "partner",
    occasion: "proposal",
    tone: "romantic",
    length: "medium",
    content: `My Love,

I have one question. One question that will determine the rest of my life.

Will you marry me?

I am not afraid of the question. I am only afraid of the answer. But I am asking anyway, because you are worth the risk.

I love you. I want forever with you. And I am ready to start that forever today.

Yours, asking the forever question,
[Your Name]`,
  },
  {
    id: "prop-13",
    title: "The Ring And The Words",
    recipient: "partner",
    occasion: "proposal",
    tone: "emotional",
    length: "long",
    content: `My Love,

I have a ring. And I have words. The ring is easy — I knew which one to get the moment I saw it. It reminded me of you. Beautiful. Unique. Perfect.

The words are harder. How do I capture everything I feel for you in a single question?

I love you. I have loved you from the moment I met you, and I will love you until the end of time.

I want to marry you. I want to be your partner, your lover, your best friend. I want to build a life with you.

So here is the ring. And here are the words.

Will you marry me?

Yours, with a ring and a heart full of love,
[Your Name]`,
  },
  {
    id: "prop-14",
    title: "The Best Is Yet To Come",
    recipient: "partner",
    occasion: "proposal",
    tone: "romantic",
    length: "medium",
    content: `My Love,

They say the best is yet to come. And I believe that. Because the best thing in my life is you, and I know that our future together will be even more beautiful than our past.

I want to spend the rest of my life discovering the best with you.

Will you marry me?

Yours, excited for the best that is yet to come,
[Your Name]`,
  },
  {
    id: "prop-15",
    title: "The Simple Question",
    recipient: "partner",
    occasion: "proposal",
    tone: "heartfelt",
    length: "short",
    content: `My Love,

I have a simple question for you.

Will you marry me?

It is simple to ask, but profound in its meaning. It means I want to spend my life with you. It means I choose you, today and always. It means I love you more than words can say.

So, will you?

Yours, hoping,
[Your Name]`,
  },
];

// ──────────────────────────────────────────────────
// EXPORT: Category data map
// ──────────────────────────────────────────────────

export const loveLettersByCategory: Record<string, CategoryData> = {
  "love-letters-for-girlfriend": { slug: "love-letters-for-girlfriend", title: "Love Letters For Girlfriend", description: "Romantic love letters for girlfriend that will make her fall in love with you all over again.", h1: "Romantic Love Letters For Girlfriend", intro: "Writing a love letter is one of the most romantic gestures you can make for your girlfriend.", letters: girlfriendLetters, relatedCategories: [{ title: "Romantic Love Letters", href: "/love-letters/romantic-love-letters" }], faq: [{ question: "How do I write a romantic love letter for my girlfriend?", answer: "Start by choosing a quiet moment to reflect on your feelings." }] },
  "love-letters-for-boyfriend": { slug: "love-letters-for-boyfriend", title: "Love Letters For Boyfriend", description: "Heartfelt love letters for boyfriend that will make him feel appreciated.", h1: "Heartfelt Love Letters For Boyfriend", intro: "Writing a love letter to your boyfriend is a beautiful way to express your deepest feelings.", letters: boyfriendLetters, relatedCategories: [{ title: "Romantic Love Letters", href: "/love-letters/romantic-love-letters" }], faq: [{ question: "How do I write a meaningful love letter for my boyfriend?", answer: "Be authentic and specific." }] },
  "love-letters-for-wife": { slug: "love-letters-for-wife", title: "Love Letters For Wife", description: "Deeply romantic love letters for wife that celebrate your marriage.", h1: "Romantic Love Letters For Wife", intro: "Your wife is your partner for life.", letters: wifeLetters, relatedCategories: [{ title: "Love Letters For Husband", href: "/love-letters/love-letters-for-husband" }], faq: [{ question: "How do I write a romantic love letter for my wife?", answer: "Start with a heartfelt greeting." }] },
  "love-letters-for-husband": { slug: "love-letters-for-husband", title: "Love Letters For Husband", description: "Heartfelt love letters for husband that honor his role in your life.", h1: "Heartfelt Love Letters For Husband", intro: "Your husband is your rock.", letters: husbandLetters, relatedCategories: [{ title: "Love Letters For Wife", href: "/love-letters/love-letters-for-wife" }], faq: [{ question: "How do I write a meaningful love letter for my husband?", answer: "Focus on his character." }] },
  "long-love-letters": { slug: "long-love-letters", title: "Long Love Letters", description: "Deep, emotional, and beautifully written long love letters.", h1: "Long Love Letters That Speak From The Heart", intro: "Sometimes a few sentences are not enough.", letters: longLoveLetters, relatedCategories: [{ title: "Short Love Letters", href: "/love-letters/short-love-letters" }], faq: [{ question: "How long should a long love letter be?", answer: "A long love letter can be anywhere from 500 to 2000+ words." }] },
  "short-love-letters": { slug: "short-love-letters", title: "Short Love Letters", description: "Sweet and concise love notes.", h1: "Short Love Letters That Say So Much", intro: "Who says love letters have to be long?", letters: shortLoveLetters, relatedCategories: [{ title: "Long Love Letters", href: "/love-letters/long-love-letters" }], faq: [{ question: "What makes a short love letter effective?", answer: "Brevity combined with genuine emotion." }] },
  "romantic-love-letters": { slug: "romantic-love-letters", title: "Romantic Love Letters", description: "The most romantic love letters ever written.", h1: "Romantic Love Letters To Sweep Them Off Their Feet", intro: "Romance is the language of the heart.", letters: romanticLetters, relatedCategories: [{ title: "Deep Love Letters", href: "/love-letters/deep-love-letters" }], faq: [{ question: "What makes a love letter romantic?", answer: "A romantic love letter comes from a place of genuine emotion." }] },
  "deep-love-letters": { slug: "deep-love-letters", title: "Deep Love Letters", description: "Profound emotional letters.", h1: "Deep Love Letters For Soulful Connection", intro: "Love has depths that most words cannot reach.", letters: deepLoveLetters, relatedCategories: [{ title: "Romantic Love Letters", href: "/love-letters/romantic-love-letters" }], faq: [{ question: "What makes a love letter deep?", answer: "Deep love letters explore the philosophical and emotional dimensions of love." }] },
  "good-morning-love-letters": { slug: "good-morning-love-letters", title: "Good Morning Love Letters For Him & Her", description: "Sweet good morning love letters for him and her, with romantic morning messages and heartfelt notes for your partner.", h1: "Good Morning Love Letters For Him & Her", intro: "If you are searching for good morning love letters for him or her, this collection is designed to help you send a romantic, heartfelt message that makes your partner smile the moment they wake up.", letters: goodMorningLetters, relatedCategories: [{ title: "Good Night Love Letters", href: "/love-letters/good-night-love-letters" }], faq: [{ question: "Should I send a good morning love letter every day?", answer: "While a daily love letter is lovely, it is more meaningful when it comes from genuine feeling and a sincere message that matches your relationship." }] },
  "good-night-love-letters": { slug: "good-night-love-letters", title: "Good Night Love Letters", description: "Sweet dreams messages.", h1: "Good Night Love Letters For Sweet Dreams", intro: "Ending the day with thoughts of love.", letters: goodNightLetters, relatedCategories: [{ title: "Good Morning Love Letters", href: "/love-letters/good-morning-love-letters" }], faq: [{ question: "How do I deliver a good night love letter?", answer: "Leave it on their pillow." }] },
  "missing-you-love-letters": { slug: "missing-you-love-letters", title: "Missing You Love Letters", description: "Heartfelt missing you letters.", h1: "Missing You Love Letters From The Heart", intro: "Distance may keep you apart.", letters: missingYouLetters, relatedCategories: [{ title: "Long Distance Love Letters", href: "/love-letters/long-distance-love-letters" }], faq: [{ question: "How do I write a missing you letter?", answer: "Acknowledge the sadness but focus on hope." }] },
  "apology-love-letters": { slug: "apology-love-letters", title: "Apology Love Letters", description: "Heartfelt apology letters.", h1: "Apology Love Letters To Heal Your Relationship", intro: "Every relationship has difficult moments.", letters: apologyLetters, relatedCategories: [{ title: "Missing You Letters", href: "/love-letters/missing-you-love-letters" }], faq: [{ question: "How do I write a sincere apology letter?", answer: "Take full responsibility without excuses." }] },
  "anniversary-love-letters": { slug: "anniversary-love-letters", title: "Anniversary Love Letters", description: "Beautiful anniversary love letters.", h1: "Anniversary Love Letters To Celebrate Your Journey", intro: "Anniversaries are a celebration of love.", letters: anniversaryLetters, relatedCategories: [{ title: "Birthday Love Letters", href: "/love-letters/birthday-love-letters" }], faq: [{ question: "What should I write in an anniversary love letter?", answer: "Start by expressing your love and gratitude." }] },
  "birthday-love-letters": { slug: "birthday-love-letters", title: "Birthday Love Letters", description: "Heartfelt birthday love messages.", h1: "Birthday Love Letters For A Special Celebration", intro: "A birthday is more than just a date.", letters: birthdayLetters, relatedCategories: [{ title: "Anniversary Love Letters", href: "/love-letters/anniversary-love-letters" }], faq: [{ question: "What should I write in a birthday love letter?", answer: "Express your gratitude for their existence." }] },
  "valentines-love-letters": { slug: "valentines-love-letters", title: "Valentine's Love Letters", description: "Passionate Valentine's Day letters.", h1: "Valentines Love Letters For The Day Of Romance", intro: "Valentine's Day is the perfect occasion.", letters: valentinesLetters, relatedCategories: [{ title: "Romantic Love Letters", href: "/love-letters/romantic-love-letters" }], faq: [{ question: "What makes a Valentine's letter special?", answer: "A Valentine's letter should celebrate your love with passion." }] },
  "long-distance-love-letters": { slug: "long-distance-love-letters", title: "Long Distance Love Letters", description: "Heartfelt long distance love letters.", h1: "Long Distance Love Letters For A Love That Knows No Bounds", intro: "Long distance relationships take strength.", letters: longDistanceLetters, relatedCategories: [{ title: "Missing You Letters", href: "/love-letters/missing-you-love-letters" }], faq: [{ question: "How often should I send long distance love letters?", answer: "Send them when you feel inspired!" }] },
  "first-love-letter": { slug: "first-love-letter", title: "First Love Letters", description: "15 first love letter examples for a crush, girlfriend, boyfriend, or someone special, with practical writing advice.", h1: "First Love Letters", intro: "Find thoughtful first love letter examples and simple advice for expressing new feelings with honesty and care.", letters: firstLoveLetterArray, relatedCategories: [], faq: [{ question: "How do I write my first love letter?", answer: "Be honest, include a real detail, and keep the message true to your relationship." }] },
  "proposal-love-letters": { slug: "proposal-love-letters", title: "Proposal Love Letters", description: "Romantic proposal letters.", h1: "Proposal Love Letters For The Big Question", intro: "A marriage proposal is one of the most significant moments.", letters: proposalLetters, relatedCategories: [{ title: "First Love Letter", href: "/love-letters/first-love-letter" }], faq: [{ question: "How do I write a proposal love letter?", answer: "Express the depth of your love." }] },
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
  const base = loveLettersByCategory[slug];
  if (!base) return null;
  const meta = loveLetterCategoryMeta[slug];
  if (!meta) return base;
  return {
    ...base,
    intro: meta.intro,
    faq: meta.faq,
  };
}
