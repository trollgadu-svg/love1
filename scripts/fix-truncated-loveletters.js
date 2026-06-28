const fs = require('fs');
let content = fs.readFileSync('src/data/loveLetters/index.ts', 'utf8');

// Find truncation point
const truncIdx = content.indexOf('id: "ann-13"');
if (truncIdx === -1) {
  console.log('Could not find truncation point');
  process.exit(1);
}

// Keep everything up to the last complete closing bracket before truncation
const keepContent = content.substring(0, truncIdx - 2);

// Close anniversaryLetters array and add all remaining categories + exports
const remaining = `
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
    content: \`My Love,

Happy Birthday! Today is a celebration of you — your life, your love, your beautiful existence.

I am so grateful that you were born. Out of all the possibilities, out of all the moments in history, you came into this world. And because you did, my life became infinitely better.

You are a gift. Not just to me, but to everyone who knows you. Your kindness, your warmth, your light — they make the world a better place.

On your birthday, I want you to feel celebrated. I want you to feel loved. I want you to know how much you mean to me.

You deserve all the happiness in the world today and every day.

Happy birthday, my love. I love you.

Yours,
[Your Name]\`,
  },
  {
    id: "bday-2",
    title: "Celebrating The Day You Came Into The World",
    recipient: "partner",
    occasion: "birthday",
    tone: "celebratory",
    length: "long",
    content: \`My Dearest,

Today, we celebrate the day you came into this world. And I cannot help but think about how lucky I am that you did.

Your existence has changed my life in ways I could never have imagined. You have brought joy, love, and meaning to my world.

On your birthday, I want to celebrate not just the day you were born, but the person you have become. You are kind, strong, beautiful, and incredible. You inspire me every day.

I hope today brings you as much joy as you bring to my life every single day.

Happy birthday, my love.

With all my heart,
[Your Name]\`,
  },
  {
    id: "bday-3",
    title: "A Birthday Letter Full Of Love",
    recipient: "partner",
    occasion: "birthday",
    tone: "romantic",
    length: "medium",
    content: \`My Love,

Happy Birthday! Today is all about you, and I want to fill it with love.

I love you. I celebrate you. I am grateful for you.

You make my world brighter just by being in it. Your smile lights up my darkest days.

I hope your birthday is as wonderful as you are.

I love you,
[Your Name]\`,
  },
  {
    id: "bday-4",
    title: "Another Year Of You, Another Year Of Joy",
    recipient: "partner",
    occasion: "birthday",
    tone: "celebratory",
    length: "long",
    content: \`My Love,

Another year of you in this world means another year of joy for me.

Every year with you has been a gift. Your presence in my life has made everything better. The good times are brighter, the hard times are easier, and the ordinary times are more meaningful.

On your birthday, I want to celebrate the wonderful person you are. You are kind, thoughtful, passionate, and beautiful. You are everything I ever wanted and more.

I hope this year brings you everything you have been dreaming of. You deserve it all.

Happy birthday, my love.

Yours,
[Your Name]\`,
  },
  {
    id: "bday-5",
    title: "To The One Who Makes Life Beautiful",
    recipient: "partner",
    occasion: "birthday",
    tone: "grateful",
    length: "medium",
    content: \`To The One Who Makes Life Beautiful,

Happy Birthday! You make life beautiful just by being in it.

Your presence turns ordinary days into celebrations. Your love fills my heart with joy.

I am so grateful that you were born, that you exist, that you are mine.

I hope your birthday is filled with as much happiness as you bring to my life.

I love you,
[Your Name]\`,
  },
  {
    id: "bday-6",
    title: "The World Is Better Because You Are In It",
    recipient: "partner",
    occasion: "birthday",
    tone: "celebratory",
    length: "long",
    content: \`My Love,

The world is better because you are in it.

Think about all the lives you have touched. All the people who are happier because they know you. All the moments of kindness you have shared. Your presence in this world makes a difference.

On your birthday, I want you to know that you matter. You matter to me, to our loved ones, to the world.

I am so grateful that you were born. I am so grateful that our paths crossed.

Happy birthday, my love. You are a gift to the world.

Yours,
[Your Name]\`,
  },
  {
    id: "bday-7",
    title: "Celebrating You Today And Always",
    recipient: "partner",
    occasion: "birthday",
    tone: "celebratory",
    length: "medium",
    content: \`My Love,

Today we celebrate you. Not just your birthday, but you — the incredible person you are.

I celebrate your kindness, your strength, your humor, your love.

I celebrate the way you make me feel, the way you care for others, the way you light up every room you enter.

You deserve to be celebrated. Today and every day.

Happy birthday, my love.

Yours,
[Your Name]\`,
  },
  {
    id: "bday-8",
    title: "A Birthday Wish For My Love",
    recipient: "partner",
    occasion: "birthday",
    tone: "romantic",
    length: "medium",
    content: \`My Love,

On your birthday, I have one wish for you: that you feel as loved as you make me feel every day.

You deserve a lifetime of happiness, and I will spend my life trying to give it to you.

Happy birthday, my darling.

I love you,
[Your Name]\`,
  },
  {
    id: "bday-9",
    title: "Thank You For Being Born",
    recipient: "partner",
    occasion: "birthday",
    tone: "grateful",
    length: "long",
    content: \`My Love,

Thank you for being born.

I know that sounds like a strange thing to say, but I mean it with all my heart. Because if you had not been born, I would never have known what it feels like to love someone this deeply.

If you had not been born, I would never have experienced the joy of your laughter, the warmth of your embrace, the comfort of your presence.

If you had not been born, my life would be missing its most beautiful chapter.

Thank you for existing. Thank you for being you. Thank you for being mine.

Happy birthday, my love.

With endless gratitude,
[Your Name]\`,
  },
  {
    id: "bday-10",
    title: "The Best Is Yet To Come",
    recipient: "partner",
    occasion: "birthday",
    tone: "celebratory",
    length: "long",
    content: \`My Love,

On your birthday, I want to remind you that the best is yet to come.

We have shared so many beautiful moments, but there are so many more waiting for us. Adventures to be had, memories to create, love to deepen.

This next year of your life holds endless possibilities. I cannot wait to walk through them with you.

Happy birthday, my love. Here is to another year of love, laughter, and happiness.

Yours, excited for the future,
[Your Name]\`,
  },
  {
    id: "bday-11",
    title: "The Birthday Letter From Your Biggest Fan",
    recipient: "partner",
    occasion: "birthday",
    tone: "proud",
    length: "medium",
    content: \`My Love,

On your birthday, I want you to know that I am your biggest fan.

I am proud of the person you are. Proud of how you handle challenges. Proud of how you treat people. Proud of the difference you make in the world.

You are remarkable. And I am so lucky to be the one who gets to celebrate you.

Happy birthday, my love.

Your biggest fan,
[Your Name]\`,
  },
  {
    id: "bday-12",
    title: "The Birthday Adventure",
    recipient: "partner",
    occasion: "birthday",
    tone: "playful",
    length: "short",
    content: \`Happy Birthday, My Love!

Today is your day. And I have plans. Cake, presents, and lots of celebrating.

But the best part of today is not the cake or the presents. It is you. Getting to spend another birthday with you is the greatest gift I could ask for.

Let us make this year the best one yet.

I love you,
[Your Name]\`,
  },
  {
    id: "bday-13",
    title: "The Birthday Reflection",
    recipient: "partner",
    occasion: "birthday",
    tone: "reflective",
    length: "medium",
    content: \`My Love,

On your birthday, I find myself reflecting on the year that has passed.

I think about the challenges you faced and overcame. The growth you experienced. The ways you became more yourself.

I think about the moments we shared. The laughter, the tears, the quiet evenings, the adventures.

I think about how much I love you. And how that love has grown over the past year.

Happy birthday, my love. I cannot wait to see what the next year brings.

I love you,
[Your Name]\`,
  },
  {
    id: "bday-14",
    title: "The Birthday Promise",
    recipient: "partner",
    occasion: "birthday",
    tone: "romantic",
    length: "medium",
    content: \`My Love,

On your birthday, I want to make you a promise.

I promise to make the next year of your life as beautiful as you have made mine.

I promise to support you, encourage you, and stand by you.

I promise to love you more with each passing day.

Happy birthday, my love. This next year is going to be our best one yet.

I love you,
[Your Name]\`,
  },
  {
    id: "bday-15",
    title: "The Birthday Wish List",
    recipient: "partner",
    occasion: "birthday",
    tone: "cute",
    length: "short",
    content: \`Happy Birthday, My Love!

I know you probably have a wish list of things you want for your birthday. But here is my wish list for you:

I wish you joy. I wish you peace. I wish you love. I wish you success. I wish you health. I wish you laughter.

And I wish you me. Because I am yours, today and always.

Happy birthday.

I love you,
[Your Name]\`,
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
    content: \`My Valentine,

On this day of love, I find myself thinking about all the reasons I love you. And I realize that I could fill pages and still not capture everything.

I love the way you smile. I love the way you laugh. I love the way you look at me when you think I am not watching.

I love your kindness, your strength, your passion. I love the way you care about the people and things that matter to you.

I love the way you love me. Fully, without reservation.

You are my Valentine, not just today, but every day. I am grateful for your love.

Happy Valentine's Day, my love.

Yours,
[Your Name]\`,
  },
  {
    id: "val-2",
    title: "You Are My Heart's Desire",
    recipient: "partner",
    occasion: "valentine's day",
    tone: "romantic",
    length: "long",
    content: \`My Love,

You are my heart's desire. The one I have been searching for, the one I have found, the one I will love forever.

On this Valentine's Day, I want to renew my commitment to you. I choose you, today and always.

I promise to love you, honor you, and cherish you. I promise to be by your side through everything.

You are my Valentine, my love, my everything.

Happy Valentine's Day.

With all my love,
[Your Name]\`,
  },
  {
    id: "val-3",
    title: "A Valentine's Day Love Letter",
    recipient: "partner",
    occasion: "valentine's day",
    tone: "romantic",
    length: "medium",
    content: \`My Love,

Happy Valentine's Day.

Today is a day to celebrate love, and I want to celebrate my love for you.

You are the most incredible person I know. You make my life better in every way.

I love you more than words can express.

Happy Valentine's Day, my darling.

Yours,
[Your Name]\`,
  },
  {
    id: "val-4",
    title: "Every Day With You Is Valentine's Day",
    recipient: "partner",
    occasion: "valentine's day",
    tone: "romantic",
    length: "long",
    content: \`My Love,

Every day with you feels like Valentine's Day. Because every day, I am reminded of how lucky I am to have you.

Every day, you give me reasons to love you more. Every day, you show me what true love looks like.

So while today is a special day to celebrate love, I celebrate our love every single day.

You are my Valentine, today and always.

I love you,
[Your Name]\`,
  },
  {
    id: "val-5",
    title: "You Are The Greatest Love Of My Life",
    recipient: "partner",
    occasion: "valentine's day",
    tone: "passionate",
    length: "long",
    content: \`My Love,

You are the greatest love of my life. Not just on Valentine's Day, but every day.

I have loved before, but never like this. Never with this depth, this intensity, this completeness.

You have shown me what love truly means. You have given me a love that I never knew was possible.

On this Valentine's Day, I want you to know that you are my everything.

I love you,
[Your Name]\`,
  },
  {
    id: "val-6",
    title: "Roses Are Red, My Love Is True",
    recipient: "partner",
    occasion: "valentine's day",
    tone: "playful",
    length: "medium",
    content: \`My Love,

Roses are red, violets are blue. I am not a poet, but my love for you is true.

Okay, I will stop with the poetry and speak from the heart.

I love you. I am grateful for you. I am lucky to have you.

Happy Valentine's Day.

Love you,
[Your Name]\`,
  },
  {
    id: "val-7",
    title: "A Heart Full Of Love For You",
    recipient: "partner",
    occasion: "valentine's day",
    tone: "romantic",
    length: "medium",
    content: \`My Love,

My heart is full of love for you. It overflows with gratitude, joy, and affection.

You are the recipient of all my love, all my devotion, all my heart.

On this Valentine's Day, I want you to know that my love for you is endless.

Happy Valentine's Day, my love.

Yours,
[Your Name]\`,
  },
  {
    id: "val-8",
    title: "Celebrating Our Love Today",
    recipient: "partner",
    occasion: "valentine's day",
    tone: "celebratory",
    length: "long",
    content: \`My Love,

Today, we celebrate our love. And what a beautiful love it is.

It is a love that has grown and deepened over time. A love that has been tested and proven strong. A love that I am grateful for every single day.

I celebrate you today. I celebrate the way you love me. I celebrate the life we have built together.

Happy Valentine's Day, my love. I am so glad you are mine.

Yours,
[Your Name]\`,
  },
  {
    id: "val-9",
    title: "You Make My World Beautiful",
    recipient: "partner",
    occasion: "valentine's day",
    tone: "romantic",
    length: "medium",
    content: \`My Love,

You make my world beautiful. Every color is brighter, every song is sweeter, every moment is more meaningful because you are in my life.

On this Valentine's Day, I want to thank you for making my world beautiful.

You are my Valentine, my love, my everything.

Happy Valentine's Day.

I love you,
[Your Name]\`,
  },
  {
    id: "val-10",
    title: "Forever My Valentine",
    recipient: "partner",
    occasion: "valentine's day",
    tone: "romantic",
    length: "long",
    content: \`My Love,

You are forever my Valentine. Not just on February 14th, but on every day of every year.

My love for you does not follow a calendar. It is not confined to special occasions. It is constant, steady, unwavering.

But I am glad that there is a day dedicated to celebrating love. Because it gives me an opportunity to tell you, in case you ever forget, how much you mean to me.

You are my Valentine, today, tomorrow, and always.

I love you,
[Your Name]\`,
  },
  {
    id: "val-11",
    title: "The Valentine's Day Surprise",
    recipient: "partner",
    occasion: "valentine's day",
    tone: "playful",
    length: "short",
    content: \`Happy Valentine's Day, My Love!

I have a surprise for you. But the surprise is not the gift I got you. The surprise is how much I love you.

It should not be a surprise, I know. I tell you all the time. But somehow, I feel like you still do not fully understand the depth of my love for you.

So here is your Valentine's Day surprise: I love you more than you will ever know.

Happy Valentine's Day.

I love you,
[Your Name]\`,
  },
  {
    id: "val-12",
    title: "The Valentine's Day Promise",
    recipient: "partner",
    occasion: "valentine's day",
    tone: "romantic",
    length: "medium",
    content: \`My Love,

On this Valentine's Day, I want to make you a promise.

I promise to love you not just today, but every day. I promise to cherish you not just on this holiday, but on every ordinary Tuesday.

I promise to be your Valentine not just when the world is celebrating love, but when no one is watching and it is just us.

You are my Valentine. Today, tomorrow, and always.

I love you,
[Your Name]\`,
  },
  {
    id: "val-13",
    title: "The Valentine's Day Reflection",
    recipient: "partner",
    occasion: "valentine's day",
    tone: "reflective",
    length: "medium",
    content: \`My Love,

Valentine's Day makes me reflect on what love really means.

It is not about the flowers or the chocolates or the fancy dinners. It is about the way you hold my hand when I am scared. The way you make me laugh when I am sad. The way you believe in me when I doubt myself.

Love is you. In every beautiful, complicated, wonderful way.

Happy Valentine's Day, my love.

I love you,
[Your Name]\`,
  },
  {
    id: "val-14",
    title: "The Valentine's Day Love Note",
    recipient: "partner",
    occasion: "valentine's day",
    tone: "cute",
    length: "short",
    content: \`Happy Valentine's Day!

I love you. That is all.

Okay, that is not all. I also love the way you snore. And the way you steal the blankets. And the way you always know exactly what to say.

But mostly, I just love you.

Happy Valentine's Day, my love.

Yours,
[Your Name]\`,
  },
  {
    id: "val-15",
    title: "The Valentine's Day Letter From The Heart",
    recipient: "partner",
    occasion: "valentine's day",
    tone: "heartfelt",
    length: "long",
    content: \`My Beloved,

On this Valentine's Day, I want to write you a letter from the deepest part of my heart.

I love you. Not because of what you do for me, but because of who you are. I love your heart, your mind, your spirit. I love the way you move through the world.

I am grateful for you. Grateful for your patience, your kindness, your love. Grateful for every moment we have shared.

I am committed to you. Committed to our love, our future, our life together.

You are my Valentine, my love, my everything. Today and always.

I love you,
[Your Name]\`,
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
    content: \`My Love,

The miles between us are many, but my love for you travels faster than any distance. It crosses oceans, mountains, and time zones just to reach you.

I will not pretend that this is easy. Some days are harder than others. I miss your touch, your voice, your presence.

But I hold on to the belief that our love is worth the distance. That every day apart is an investment in a future where we never have to say goodbye again.

Until we are together again, I will keep loving you from afar.

I love you. Distance means so little when someone means so much.

Yours, across every mile,
[Your Name]\`,
  },
  {
    id: "ld-2",
    title: "Our Love Knows No Distance",
    recipient: "partner",
    occasion: "long distance",
    tone: "romantic",
    length: "long",
    content: \`My Dearest,

They say that love knows no distance, and I am learning that to be true. Even though we are separated by miles, I feel you with me every single day.

I feel you in the warmth of the morning sun. I feel you in the gentle breeze. I feel you in the stars at night.

Our love has been tested by distance, and it has proven to be unbreakable. If we can survive this, we can survive anything.

Stay strong, my love. We are in this together.

I love you, always and forever.

Yours,
[Your Name]\`,
  },
  {
    id: "ld-3",
    title: "Until I Hold You Again",
    recipient: "partner",
    occasion: "long distance",
    tone: "emotional",
    length: "short",
    content: \`My Love,

Just a short note to tell you that I am thinking of you.

I was looking at pictures of us today. Your smile made me smile and cry at the same time.

Hang in there, my love. This distance is temporary, but our love is forever.

Cannot wait to hold you again.

I love you,
[Your Name]\`,
  },
  {
    id: "ld-4",
    title: "A Love That Bridges Any Distance",
    recipient: "partner",
    occasion: "long distance",
    tone: "romantic",
    length: "long",
    content: \`My Darling,

Sometimes I wonder how many miles we will have to endure before we finally close this distance. And then I realize — I would travel a million miles if at the end of it all, I get to be with you.

You are worth every mile. You are worth every tear, every lonely night.

This journey has taught me the true meaning of commitment. Choosing to love someone from a distance takes real strength. And I am so proud of us for having that strength.

One day, we will look back at this time and smile. We will know that true love conquers all.

Until then, I will keep building this bridge of love that connects us.

Forever yours,
[Your Name]\`,
  },
  {
    id: "ld-5",
    title: "Counting Down The Days",
    recipient: "partner",
    occasion: "long distance",
    tone: "tender",
    length: "short",
    content: \`My Love,

I have a countdown on my phone. It tells me how many days until I see you again.

Every day that passes is one day closer to you.

I love you more than I ever thought I could love anyone.

See you soon, my love.

Yours,
[Your Name]\`,
  },
  {
    id: "ld-6",
    title: "The Distance Is Teaching Us",
    recipient: "partner",
    occasion: "long distance",
    tone: "reflective",
    length: "long",
    content: \`My Love,

This distance is teaching us things that we could not learn any other way.

It is teaching us patience. Waiting for each other, trusting the process, believing in our future.

It is teaching us communication. We cannot rely on physical presence, so we have learned to express ourselves with words.

It is teaching us gratitude. We never take our time together for granted. Every moment is precious.

It is teaching us strength. We are building a love that can withstand anything.

When we finally close this distance, we will be stronger, wiser, and more grateful than couples who never had to wait.

This distance is not our enemy. It is our teacher.

I love you,
[Your Name]\`,
  },
  {
    id: "ld-7",
    title: "Thinking Of You Across The Miles",
    recipient: "partner",
    occasion: "long distance",
    tone: "tender",
    length: "medium",
    content: \`My Love,

Thinking of you across the miles.

I wonder what you are doing right now. I hope you are happy. I hope you are taking care of yourself.

I am counting the moments until we can be together again.

Until then, know that you are loved, missed, and cherished.

Yours,
[Your Name]\`,
  },
  {
    id: "ld-8",
    title: "The Same Moon, The Same Love",
    recipient: "partner",
    occasion: "long distance",
    tone: "romantic",
    length: "long",
    content: \`My Love,

Tonight, look up at the moon. We may be in different places, but we are looking at the same moon. And that connects us.

We are sharing the same stars, the same sky, the same universe. And most importantly, we are sharing the same love.

Distance cannot diminish what we have. It cannot touch the love that lives in our hearts.

So when you miss me, look at the moon. Know that I am looking at it too. And know that my love for you is as constant as the stars.

I love you, across any distance.

Yours,
[Your Name]\`,
  },
  {
    id: "ld-9",
    title: "Every Goodbye Brings Us Closer To Forever",
    recipient: "partner",
    occasion: "long distance",
    tone: "emotional",
    length: "medium",
    content: \`My Love,

Every goodbye is hard. My heart aches every time we part.

But I have come to see our goodbyes differently. Every goodbye is a promise of a hello. Every goodbye brings us one step closer to the day when we will not have to say it anymore.

So I will say goodbye with a smile, knowing that it is bringing us closer to forever.

I love you. See you soon.

Yours,
[Your Name]\`,
  },
  {
    id: "ld-10",
    title: "Our Love Is Worth Every Mile",
    recipient: "partner",
    occasion: "long distance",
    tone: "romantic",
    length: "long",
    content: \`My Love,

Our love is worth every mile.

Every lonely night, every missed touch, every moment of longing — it is all worth it. Because what we have is rare and precious.

Some people spend their whole lives searching for a love like ours. We found it. And even though distance challenges us, it cannot break us.

I would rather have a long-distance relationship with you than a close-distance relationship with anyone else.

Because you are worth it. We are worth it.

I love you, and I will keep loving you across every mile.

Yours, completely,
[Your Name]\`,
  },
  {
    id: "ld-11",
    title: "The Letters We Exchange",
    recipient: "partner",
    occasion: "long distance",
    tone: "tender",
    length: "medium",
    content: \`My Love,

I love the letters we exchange. They are more than just words on paper. They are pieces of our hearts, traveling across the miles to reach each other.

Every letter I receive from you is a treasure. I read them over and over, finding new meaning each time.

Every letter I send to you carries a piece of me with it. My love, my longing, my hope.

Our letters are proof that distance cannot silence love. They are our voices when we cannot speak. They are our embrace when we cannot touch.

Keep writing. I will keep reading. And one day, we will not need letters anymore because we will be together.

I love you,
[Your Name]\`,
  },
  {
    id: "ld-12",
    title: "The Future That Awaits Us",
    recipient: "partner",
    occasion: "long distance",
    tone: "hopeful",
    length: "medium",
    content: \`My Love,

I have been dreaming about the future that awaits us. A future where distance is just a memory. A future where we wake up together every morning.

I imagine our home. The way we will decorate it. The routines we will build. The life we will create.

I imagine the simple things. Cooking dinner together. Watching movies on the couch. Taking walks in the neighborhood.

These are the things that keep me going. The knowledge that this distance is temporary, but our future is forever.

I cannot wait to live that future with you.

I love you,
[Your Name]\`,
  },
  {
    id: "ld-13",
    title: "The Strength Of Our Love",
    recipient: "partner",
    occasion: "long distance",
    tone: "emotional",
    length: "medium",
    content: \`My Love,

Sometimes I marvel at the strength of our love. Most couples take their time together for granted. They do not know what it means to fight for every moment.

But we do. We know the value of every second we share. We know the cost of every mile between us.

And still, we choose this. We choose each other. We choose love over convenience, commitment over ease.

That takes strength. And we have it. Together.

I am so proud of us.

I love you,
[Your Name]\`,
  },
  {
    id: "ld-14",
    title: "The Phone Call That Made My Day",
    recipient: "partner",
    occasion: "long distance",
    tone: "grateful",
    length: "short",
    content: \`My Love,

Your phone call today made everything better.

Hearing your voice reminded me why I am doing this. Why I am enduring the distance. Why I am holding on.

Because you are worth it. Your voice is worth it. Your love is worth it.

Thank you for calling. Thank you for being you.

I love you,
[Your Name]\`,
  },
  {
    id: "ld-15",
    title: "The Day We Close The Distance",
    recipient: "partner",
    occasion: "long distance",
    tone: "passionate",
    length: "long",
    content: \`My Love,

I have been imagining the day we close the distance. The day when we no longer have to say goodbye.

I imagine us in our home, doing ordinary things. Making breakfast together. Arguing about what to watch on TV. Falling asleep in each other's arms.

I imagine never having to calculate time zones again. Never having to say \\\"I will see you in three months.\\\" Never having to hang up the phone and feel the silence.

That day is coming. I believe it with my whole heart.

And when it comes, I will hold you and never let go.

Until then, I will keep loving you across the miles.

I love you,
[Your Name]\`,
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
    content: \`To You,

I am not sure how to start this letter. I have written it a hundred times in my head, but putting the words on paper feels different. More real. More vulnerable.

I have been wanting to tell you how I feel for a while now. Every time I try to say it in person, the words get stuck. So I am writing them instead.

I like you. I really, truly like you.

I like the way you smile. I like the way you laugh. I like the way your eyes light up when you talk about things you are passionate about.

I like the way you make me feel when I am around you. Like I am the only person in the world. Like everything is going to be okay.

I am not sure if you feel the same way. And that is okay. I just needed you to know.

I hope we can spend more time together. I hope you will give me a chance to show you who I am.

With nervous hope,
[Your Name]\`,
  },
  {
    id: "first-2",
    title: "I Have Been Wanting To Tell You",
    recipient: "partner",
    occasion: "first love letter",
    tone: "sweet",
    length: "long",
    content: \`Dear You,

I have been wanting to tell you something for a while. Every time we talk, I find myself wanting to say it, but the moment never feels right.

So I am writing this letter.

I think you are amazing. I love spending time with you. Every conversation we have leaves me wanting more.

I find myself thinking about you when we are apart. Wondering what you are doing. Hoping you are thinking about me too.

I do not know what the future holds. But I know that I want you to be a part of it.

I hope this letter does not make things awkward. I just needed you to know how I feel.

Hopefully yours,
[Your Name]\`,
  },
  {
    id: "first-3",
    title: "A Letter From The Heart",
    recipient: "partner",
    occasion: "first love letter",
    tone: "romantic",
    length: "medium",
    content: \`To My Dearest,

This is my first love letter to you. I hope it is the first of many.

I want you to know that you have captured my heart. From the moment we met, I knew there was something special about you.

You are kind, thoughtful, and beautiful. You make me want to be a better person.

I hope you will give me a chance to show you how much you mean to me.

Yours,
[Your Name]\`,
  },
  {
    id: "first-4",
    title: "Taking A Chance On Us",
    recipient: "partner",
    occasion: "first love letter",
    tone: "nervous",
    length: "long",
    content: \`Dear You,

I am taking a chance by writing this letter. A chance that you might feel the same way. A chance that this could be the beginning of something beautiful.

I have gotten to know you, and I like what I have seen. You are genuine, kind, and wonderful to be around.

I find myself looking forward to our conversations. I find myself thinking about you when we are apart.

I do not know what will happen after you read this. But I am glad I finally found the courage to write it.

I hope you give us a chance.

Hopefully,
[Your Name]\`,
  },
  {
    id: "first-5",
    title: "The Beginning Of Something Beautiful",
    recipient: "partner",
    occasion: "first love letter",
    tone: "romantic",
    length: "medium",
    content: \`My Love,

I hope it is not too soon to call you that. But in my heart, that is what you are becoming.

This is the beginning of something beautiful. I can feel it.

I want to explore this connection with you. I want to see where it leads.

You are special. And I am excited to discover all the reasons why.

Yours, at the beginning,
[Your Name]\`,
  },
  {
    id: "first-6",
    title: "Words I Have Been Too Shy To Say",
    recipient: "partner",
    occasion: "first love letter",
    tone: "nervous",
    length: "long",
    content: \`To You,

These are words I have been too shy to say out loud. So I am writing them instead.

I think about you more than I probably should. I replay our conversations in my mind. I smile when I get a message from you.

I do not know exactly what this feeling is. But I know it is real. I know it is strong. And I know it involves you.

I am not good at expressing my feelings. That is why I am writing this letter. It is easier to be honest when you cannot see me blushing.

So here is my honesty: I like you. A lot. And I hope you feel the same.

Yours, shyly,
[Your Name]\`,
  },
  {
    id: "first-7",
    title: "I Could Not Keep This To Myself",
    recipient: "partner",
    occasion: "first love letter",
    tone: "sweet",
    length: "medium",
    content: \`Dear You,

I could not keep this to myself any longer.

I have feelings for you. Real, genuine feelings.

You make me happy. You make me smile. You make me want to be a better person.

I hope you will give me a chance to show you how much you mean to me.

Yours,
[Your Name]\`,
  },
  {
    id: "first-8",
    title: "A New Chapter Begins",
    recipient: "partner",
    occasion: "first love letter",
    tone: "romantic",
    length: "long",
    content: \`To My Dearest,

A new chapter begins today. The chapter where I finally tell you how I feel.

I have been holding back, afraid of rejection, afraid of changing our friendship. But I realized that not telling you would be a bigger regret than telling you and hearing that you do not feel the same.

So here it is: I have fallen for you.

I love the way you think. I love the way you see the world. I love the way you make me feel seen.

I do not know what the next chapter holds. But I hope it includes you.

Yours, starting a new chapter,
[Your Name]\`,
  },
  {
    id: "first-9",
    title: "This Is Me Being Vulnerable",
    recipient: "partner",
    occasion: "first love letter",
    tone: "vulnerable",
    length: "long",
    content: \`Dear You,

This is me being vulnerable. This is me putting my heart on the line.

I like you. I really, truly like you.

I am scared to admit it. Scared of what it might mean. Scared of losing what we have.

But I am more scared of never knowing what could have been.

So here I am. Being vulnerable. Being honest. Being brave.

I hope you will be gentle with my heart.

Yours, vulnerably,
[Your Name]\`,
  },
  {
    id: "first-10",
    title: "Here Goes Nothing... And Everything",
    recipient: "partner",
    occasion: "first love letter",
    tone: "nervous",
    length: "medium",
    content: \`To You,

Here goes nothing... and everything.

I have feelings for you. There, I said it.

I do not know how you will react. I do not know what will happen next. But I know that I had to tell you.

You are incredible. You deserve to know how I feel.

I hope this is the beginning of something wonderful.

Yours, hoping,
[Your Name]\`,
  },
  {
    id: "first-11",
    title: "The First Step",
    recipient: "partner",
    occasion: "first love letter",
    tone: "sweet",
    length: "short",
    content: \`Dear You,

This is the first step. The first step toward something I hope will be beautiful.

I like you. I think you are wonderful. And I would love to get to know you better.

That is all. Just wanted you to know.

Hopefully yours,
[Your Name]\`,
  },
  {
    id: "first-12",
    title: "The Letter I Was Too Scared To Write",
    recipient: "partner",
    occasion: "first love letter",
    tone: "vulnerable",
    length: "medium",
    content: \`To You,

This is the letter I was too scared to write. I have started it a dozen times and deleted it. I have talked myself out of sending it more times than I can count.

But here it is. The truth.

I think about you. More than I should. More than is probably normal.

And I have realized that I would rather know the truth than wonder what if.

So here is my truth: I have feelings for you. And I would love to see where this could go.

Yours, finally brave enough,
[Your Name]\`,
  },
  {
    id: "first-13",
    title: "The Beginning",
    recipient: "partner",
    occasion: "first love letter",
    tone: "romantic",
    length: "short",
    content: \`Dear You,

This is the beginning. The beginning of something I hope will be wonderful.

I like you. I think you are amazing. And I would love to explore this connection with you.

That is all. The rest is up to you.

Yours,
[Your Name]\`,
  },
  {
    id: "first-14",
    title: "The Confession",
    recipient: "partner",
    occasion: "first love letter",
    tone: "nervous",
    length: "medium",
    content: \`To You,

I have a confession to make.

I have been pretending that I do not have feelings for you. I have been telling myself that we are just friends. I have been ignoring the way my heart races when you walk into the room.

But I cannot pretend anymore.

I like you. I really, truly like you. And I needed you to know.

I hope this does not change things between us. But if it does, I hope it changes them for the better.

Yours, honestly,
[Your Name]\`,
  },
  {
    id: "first-15",
    title: "The Hope",
    recipient: "partner",
    occasion: "first love letter",
    tone: "sweet",
    length: "short",
    content: \`Dear You,

I am writing this letter with hope in my heart. Hope that you feel the same way. Hope that this is the beginning of something beautiful.

I like you. I think you are wonderful. And I would love to get to know you better.

I hope you give me a chance.

Yours, hopefully,
[Your Name]\`,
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
    content: \`My Love,

I have been trying to find the right words to ask you this question. I have rehearsed it a hundred times, but every time I look at you, the words get caught in my throat.

So I am writing them instead.

I want to spend the rest of my life with you.

I want to wake up next to you every morning. I want to fall asleep beside you every night. I want to share every meal, every adventure, every quiet moment with you.

I want to build a home with you. I want to create a family with you. I want to grow old with you.

Life with you is the best life I can imagine. And I do not want to imagine it — I want to live it. With you.

So I am asking you, with all my heart:

Will you marry me?

Yours, forever and always,
[Your Name]\`,
  },
  {
    id: "prop-2",
    title: "The Question I Have Been Waiting To Ask",
    recipient: "partner",
    occasion: "proposal",
    tone: "romantic",
    length: "long",
    content: \`My Dearest Love,

From the moment I met you, I knew something had changed. I did not know exactly what it was at the time, but I knew that my life would never be the same.

You have become my best friend, my confidante, my greatest love. You have shown me what it means to be truly loved and to love in return.

I cannot imagine my future without you in it. Every dream I have, every goal I set, every hope I hold — you are a part of all of them.

I want to make it official. I want to stand before our loved ones and vow to love you for the rest of my life. I want to call you my husband/wife.

Will you marry me?

With all my love,
[Your Name]\`,
  },
  {
    id: "prop-3",
    title: "A Lifetime Begins With One Question",
    recipient: "partner",
    occasion: "proposal",
    tone: "romantic",
    length: "medium",
    content: \`My Love,

A lifetime of happiness begins with one question.

Will you marry me?

I have thought about this moment for so long. And now that it is here, all I feel is certainty.

I am certain that I want to spend my life with you. I am certain that you are the one for me.

The only thing I am not certain about is your answer. So I am asking.

Will you make me the happiest person in the world?

Yours, hoping,
[Your Name]\`,
  },
  {
    id: "prop-4",
    title: "You Are My Everything, And I Want Forever",
    recipient: "partner",
    occasion: "proposal",
    tone: "emotional",
    length: "long",
    content: \`My Love,

You are my everything. My best friend, my partner, my greatest love.

I want forever with you. I know that forever is a long time, but it is not long enough to love you.

I want to marry you. I want to commit to you in front of everyone we love. I want to make promises that I will keep for the rest of my life.

I promise to love you, honor you, and cherish you. I promise to be by your side through everything. I promise to choose you every single day.

All I need is for you to say yes.

Will you marry me?

Yours, forever,
[Your Name]\`,
  },
  {
    id: "prop-5",
    title: "The Start Of Our Forever",
    recipient: "partner",
    occasion: "proposal",
    tone: "romantic",
    length: "medium",
    content: \`My Love,

Today marks the start of our forever. Because today, I am asking you the most important question I will ever ask.

Will you marry me?

I want to start our forever today. I want to begin the journey of spending the rest of my life with you.

You are my person. My home. My heart.

Please say yes.

Yours, ready for forever,
[Your Name]\`,
  },
  {
    id: "prop-6",
    title: "I Want To Build A Life With You",
    recipient: "partner",
    occasion: "proposal",
    tone: "emotional",
    length: "long",
    content: \`My Love,

I want to build a life with you.

I want to build a home filled with laughter. I want to build a family rooted in love. I want to build a future full of hope.

I want to be the person you turn to in good times and bad. I want to be your partner in every adventure, your comfort in every challenge, your love in every moment.

I cannot build this life without you. You are the most essential part of every dream I have.

So I am asking you, with all my heart:

Will you build this life with me? Will you marry me?

Yours, ready to build,
[Your Name]\`,
  },
  {
    id: "prop-7",
    title: "My Heart Is Asking Yours",
    recipient: "partner",
    occasion: "proposal",
    tone: "romantic",
    length: "medium",
    content: \`My Love,

My heart is asking yours a question.

Will you marry me?

It is a simple question with a profound answer. Because your answer will determine the rest of my life.

I am hoping, with every fiber of my being, that your answer is yes.

Because I want to spend the rest of my life making you happy. I want to love you, support you, and cherish you for as long as I live.

Please say yes.

Yours, heart in hand,
[Your Name]\`,
  },
  {
    id: "prop-8",
    title: "Every Love Story Leads To This Moment",
    recipient: "partner",
    occasion: "proposal",
    tone: "romantic",
    length: "long",
    content: \`My Love,

Every love story has a pivotal moment. The moment when everything changes. The moment when two people decide to become one.

This is our moment.

Our love story has been my favorite story to live. Every chapter has been more beautiful than the last. But the best chapter is yet to come — the chapter where we become husband and wife.

I am ready for that chapter. I am ready to spend the rest of my life writing it with you.

Will you marry me?

Yours, ready for our next chapter,
[Your Name]\`,
  },
  {
    id: "prop-9",
    title: "I Choose You, Today And Forever",
    recipient: "partner",
    occasion: "proposal",
    tone: "emotional",
    length: "long",
    content: \`My Love,

I choose you.

I choose you today, and I will choose you forever.

I choose your smile, your laugh, your voice. I choose your kindness, your strength, your heart.

I choose the life we will build together. I choose the future we will share. I choose the love that will carry us through everything.

Now I am asking you to choose me too.

Will you marry me?

Yours, choosing you,
[Your Name]\`,
  },
  {
    id: "prop-10",
    title: "The Answer To Every Question Is You",
    recipient: "partner",
    occasion: "proposal",
    tone: "romantic",
    length: "long",
    content: \`My Love,

The answer to every question is you.

What makes me happy? You.

What do I look forward to? You.

What do I want for my future? You.

Who do I want to spend my life with? You.

So now I have one more question, and I am hoping the answer is yes.

Will you marry me?

Yours, with all my love,
[Your Name]\`,
  },
  {
    id: "prop-11",
    title: "The Proposal Letter",
    recipient: "partner",
    occasion: "proposal",
    tone: "romantic",
    length: "medium",
    content: \`My Love,

I have a question for you. It is the most important question I will ever ask.

Will you marry me?

I have thought about this moment for so long. I have imagined every detail. But the only detail that matters is your answer.

I love you. I want to spend my life with you. I want to be your partner, your husband/wife, your everything.

Please say yes.

Yours, waiting for your answer,
[Your Name]\`,
  },
  {
    id: "prop-12",
    title: "The Forever Question",
    recipient: "partner",
    occasion: "proposal",
    tone: "romantic",
    length: "medium",
    content: \`My Love,

I have one question. One question that will determine the rest of my life.

Will you marry me?

I am not afraid of the question. I am only afraid of the answer. But I am asking anyway, because you are worth the risk.

I love you. I want forever with you. And I am ready to start that forever today.

Yours, asking the forever question,
[Your Name]\`,
  },
  {
    id: "prop-13",
    title: "The Ring And The Words",
    recipient: "partner",
    occasion: "proposal",
    tone: "emotional",
    length: "long",
    content: \`My Love,

I have a ring. And I have words. The ring is easy — I knew which one to get the moment I saw it. It reminded me of you. Beautiful. Unique. Perfect.

The words are harder. How do I capture everything I feel for you in a single question?

I love you. I have loved you from the moment I met you, and I will love you until the end of time.

I want to marry you. I want to be your partner, your lover, your best friend. I want to build a life with you.

So here is the ring. And here are the words.

Will you marry me?

Yours, with a ring and a heart full of love,
[Your Name]\`,
  },
  {
    id: "prop-14",
    title: "The Best Is Yet To Come",
    recipient: "partner",
    occasion: "proposal",
    tone: "romantic",
    length: "medium",
    content: \`My Love,

They say the best is yet to come. And I believe that. Because the best thing in my life is you, and I know that our future together will be even more beautiful than our past.

I want to spend the rest of my life discovering the best with you.

Will you marry me?

Yours, excited for the best that is yet to come,
[Your Name]\`,
  },
  {
    id: "prop-15",
    title: "The Simple Question",
    recipient: "partner",
    occasion: "proposal",
    tone: "heartfelt",
    length: "short",
    content: \`My Love,

I have a simple question for you.

Will you marry me?

It is simple to ask, but profound in its meaning. It means I want to spend my life with you. It means I choose you, today and always. It means I love you more than words can say.

So, will you?

Yours, hoping,
[Your Name]\`,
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
  "good-morning-love-letters": { slug: "good-morning-love-letters", title: "Good Morning Love Letters", description: "Start your partner's day with love.", h1: "Good Morning Love Letters To Brighten Their Day", intro: "There is something magical about waking up to a love letter.", letters: goodMorningLetters, relatedCategories: [{ title: "Good Night Love Letters", href: "/love-letters/good-night-love-letters" }], faq: [{ question: "Should I send a good morning love letter every day?", answer: "While a daily love letter is lovely, it is more meaningful when it comes from genuine feeling." }] },
  "good-night-love-letters": { slug: "good-night-love-letters", title: "Good Night Love Letters", description: "Sweet dreams messages.", h1: "Good Night Love Letters For Sweet Dreams", intro: "Ending the day with thoughts of love.", letters: goodNightLetters, relatedCategories: [{ title: "Good Morning Love Letters", href: "/love-letters/good-morning-love-letters" }], faq: [{ question: "How do I deliver a good night love letter?", answer: "Leave it on their pillow." }] },
  "missing-you-love-letters": { slug: "missing-you-love-letters", title: "Missing You Love Letters", description: "Heartfelt missing you letters.", h1: "Missing You Love Letters From The Heart", intro: "Distance may keep you apart.", letters: missingYouLetters, relatedCategories: [{ title: "Long Distance Love Letters", href: "/love-letters/long-distance-love-letters" }], faq: [{ question: "How do I write a missing you letter?", answer: "Acknowledge the sadness but focus on hope." }] },
  "apology-love-letters": { slug: "apology-love-letters", title: "Apology Love Letters", description: "Heartfelt apology letters.", h1: "Apology Love Letters To Heal Your Relationship", intro: "Every relationship has difficult moments.", letters: apologyLetters, relatedCategories: [{ title: "Missing You Letters", href: "/love-letters/missing-you-love-letters" }], faq: [{ question: "How do I write a sincere apology letter?", answer: "Take full responsibility without excuses." }] },
  "anniversary-love-letters": { slug: "anniversary-love-letters", title: "Anniversary Love Letters", description: "Beautiful anniversary love letters.", h1: "Anniversary Love Letters To Celebrate Your Journey", intro: "Anniversaries are a celebration of love.", letters: anniversaryLetters, relatedCategories: [{ title: "Birthday Love Letters", href: "/love-letters/birthday-love-letters" }], faq: [{ question: "What should I write in an anniversary love letter?", answer: "Start by expressing your love and gratitude." }] },
  "birthday-love-letters": { slug: "birthday-love-letters", title: "Birthday Love Letters", description: "Heartfelt birthday love messages.", h1: "Birthday Love Letters For A Special Celebration", intro: "A birthday is more than just a date.", letters: birthdayLetters, relatedCategories: [{ title: "Anniversary Love Letters", href: "/love-letters/anniversary-love-letters" }], faq: [{ question: "What should I write in a birthday love letter?", answer: "Express your gratitude for their existence." }] },
  "valentines-love-letters": { slug: "valentines-love-letters", title: "Valentine's Love Letters", description: "Passionate Valentine's Day letters.", h1: "Valentines Love Letters For The Day Of Romance", intro: "Valentine's Day is the perfect occasion.", letters: valentinesLetters, relatedCategories: [{ title: "Romantic Love Letters", href: "/love-letters/romantic-love-letters" }], faq: [{ question: "What makes a Valentine's letter special?", answer: "A Valentine's letter should celebrate your love with passion." }] },
  "long-distance-love-letters": { slug: "long-distance-love-letters", title: "Long Distance Love Letters", description: "Heartfelt long distance love letters.", h1: "Long Distance Love Letters For A Love That Knows No Bounds", intro: "Long distance relationships take strength.", letters: longDistanceLetters, relatedCategories: [{ title: "Missing You Letters", href: "/love-letters/missing-you-love-letters" }], faq: [{ question: "How often should I send long distance love letters?", answer: "Send them when you feel inspired!" }] },
  "first-love-letter": { slug: "first-love-letter", title: "First Love Letter", description: "Your first love letter to someone special.", h1: "First Love Letter To Express Your Feelings", intro: "Writing your first love letter is both terrifying and thrilling.", letters: firstLoveLetterArray, relatedCategories: [{ title: "Proposal Love Letters", href: "/love-letters/proposal-love-letters" }], faq: [{ question: "How do I write my first love letter?", answer: "Be honest and vulnerable." }] },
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
  return loveLettersByCategory[slug] || null;
}
`;

const finalContent = keepContent + remaining;
fs.writeFileSync('src/data/loveLetters/index.ts', finalContent);
console.log('✅ File fixed successfully!');
console.log('File size:', finalContent.length, 'bytes');
console.log('Has getCategoryData:', finalContent.includes('export function getCategoryData'));
console.log('Has proposalLetters:', finalContent.includes('const proposalLetters'));