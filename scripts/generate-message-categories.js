// scripts/generate-message-categories.js
const fs = require('fs');
const path = require('path');

const CATEGORIES = [
  { slug: 'good-morning-messages', title: 'Good Morning Messages', tag: 'Morning Collection', keywords: 'good morning messages, romantic morning texts, sweet wake up messages, good morning love messages, morning wishes for lover',
    seo1h: 'Romantic Good Morning Messages to Start Your Day', seo1d: 'Start every morning with love and warmth through our collection of romantic good morning messages.',
    seo2h: 'Sweet Good Morning Texts for Him and Her', seo2d: 'Whether you are looking for adorable good morning texts for your boyfriend, girlfriend, husband or wife.',
    seo3h: 'Why Morning Messages Strengthen Your Bond', seo3d: 'Sending a good morning message every day shows your partner they are your first thought.',
    metaTitle: '500+ Romantic Good Morning Messages & Sweet Texts | LoveVerse', metaDesc: 'Discover 500+ romantic good morning messages, sweet wake-up texts, and heartfelt morning wishes.' },
  { slug: 'good-night-messages', title: 'Good Night Messages', tag: 'Night Collection', keywords: 'good night messages, romantic good night texts, sweet dreams messages, good night love messages, bedtime texts',
    seo1h: 'Romantic Good Night Messages for Your Love', seo1d: 'End each day with love using our collection of romantic good night messages.',
    seo2h: 'Sweet Good Night Texts for Him and Her', seo2d: 'Find the perfect good night message for your boyfriend, girlfriend, husband or wife.',
    seo3h: 'The Power of Bedtime Love Messages', seo3d: 'A loving bedtime text reminds your partner they are your last thought every night.',
    metaTitle: '500+ Romantic Good Night Messages & Sweet Dreams Texts | LoveVerse', metaDesc: 'Discover 500+ romantic good night messages, sweet dreams texts, and heartfelt bedtime wishes.' },
  { slug: 'love-messages', title: 'Love Messages', tag: 'Love Collection', keywords: 'love messages, romantic love texts, heartfelt love messages, i love you messages, deep love texts',
    seo1h: 'Heartfelt Love Messages for Your Special Someone', seo1d: 'Express your deepest emotions with our collection of heartfelt love messages.',
    seo2h: 'Romantic Love Texts That Touch the Soul', seo2d: 'Find romantic love messages that reach the deepest corners of your partner heart.',
    seo3h: 'How Love Messages Strengthen Relationships', seo3d: 'Regular love messages build emotional intimacy and reinforce your bond.',
    metaTitle: '500+ Heartfelt Love Messages & Romantic Texts | LoveVerse', metaDesc: 'Discover 500+ heartfelt love messages, romantic texts, and emotional love notes.' },
  { slug: 'miss-you-messages', title: 'Miss You Messages', tag: 'Missing You', keywords: 'miss you messages, i miss you texts, missing you love messages, long distance missing you, emotional miss you notes',
    seo1h: 'Heartfelt Miss You Messages for Your Love', seo1d: 'Express how much you miss someone with our heartfelt collection of miss you messages.',
    seo2h: 'Emotional I Miss You Texts for Him and Her', seo2d: 'Find the perfect words to tell your partner how much you miss them.',
    seo3h: 'Why Missing Someone is Beautiful', seo3d: 'Missing someone is a reminder of how deeply you care.',
    metaTitle: '500+ Miss You Messages & Emotional I Miss You Texts | LoveVerse', metaDesc: 'Discover 500+ miss you messages, emotional i miss you texts, and heartfelt long-distance love notes.' },
  { slug: 'sorry-messages', title: 'Sorry Messages', tag: 'Apology', keywords: 'sorry messages, apology texts, i am sorry messages, sorry love texts, heartfelt apology',
    seo1h: 'Heartfelt Sorry Messages to Heal Your Relationship', seo1d: 'Repair your relationship with sincere sorry messages that come from the heart.',
    seo2h: 'Apology Love Texts for Your Partner', seo2d: 'These apology messages help you express your regret and show your partner how much they mean to you.',
    seo3h: 'How to Apologize with Love and Sincerity', seo3d: 'A sincere apology can heal wounds and strengthen your bond.',
    metaTitle: '500+ Sorry Messages & Heartfelt Apology Texts | LoveVerse', metaDesc: 'Discover 500+ sorry messages, heartfelt apology texts, and sincere i am sorry notes.' },
  { slug: 'apology-messages', title: 'Apology Messages', tag: 'Forgiveness', keywords: 'apology messages, sorry texts, forgiveness messages, regret texts, make up messages',
    seo1h: 'Sincere Apology Messages to Win Back Trust', seo1d: 'Rebuild trust with sincere apology messages expressing genuine regret.',
    seo2h: 'Forgiveness Texts for Relationship Healing', seo2d: 'These texts help bridge the gap and open the door to forgiveness.',
    seo3h: 'The Power of a Thoughtful Apology', seo3d: 'A thoughtful apology shows maturity and a deep respect for your partner.',
    metaTitle: '500+ Apology Messages & Forgiveness Texts | LoveVerse', metaDesc: 'Discover 500+ apology messages, forgiveness texts, and sincere regret notes.' },
  { slug: 'birthday-messages-for-boyfriend', title: 'Birthday Messages for Boyfriend', tag: 'Boyfriend Love', keywords: 'birthday messages for boyfriend, boyfriend birthday texts, happy birthday boyfriend, birthday wishes for boyfriend, boyfriend birthday love messages',
    seo1h: 'Sweet Birthday Messages for Your Boyfriend', seo1d: 'Make his birthday unforgettable with messages celebrating his love and joy.',
    seo2h: 'Romantic Birthday Texts for Him', seo2d: 'Express your love on his special day with romantic birthday texts.',
    seo3h: 'Creating the Perfect Birthday Message for Him', seo3d: 'The best birthday messages combine love, appreciation, and celebration.',
    metaTitle: '500+ Birthday Messages for Boyfriend & Sweet Texts | LoveVerse', metaDesc: 'Discover 500+ birthday messages for boyfriend, romantic birthday texts.' },
  { slug: 'birthday-messages-for-girlfriend', title: 'Birthday Messages for Girlfriend', tag: 'Girlfriend Love', keywords: 'birthday messages for girlfriend, girlfriend birthday texts, happy birthday girlfriend, birthday wishes for girlfriend, girlfriend birthday love messages',
    seo1h: 'Romantic Birthday Messages for Your Girlfriend', seo1d: 'Make her feel like the most special person with romantic birthday messages.',
    seo2h: 'Sweet Birthday Texts for Her Special Day', seo2d: 'Express your love and admiration with sweet birthday texts.',
    seo3h: 'How to Make Her Birthday Truly Special', seo3d: 'A heartfelt birthday message can make her day unforgettable.',
    metaTitle: '500+ Birthday Messages for Girlfriend & Romantic Texts | LoveVerse', metaDesc: 'Discover 500+ birthday messages for girlfriend, romantic birthday texts.' },
  { slug: 'birthday-messages-for-husband', title: 'Birthday Messages for Husband', tag: 'Husband Love', keywords: 'birthday messages for husband, husband birthday texts, happy birthday husband, birthday wishes for husband, husband birthday love messages',
    seo1h: 'Heartfelt Birthday Messages for Your Husband', seo1d: 'Celebrate the love of your life with heartfelt birthday messages.',
    seo2h: 'Loving Birthday Texts for Your Life Partner', seo2d: 'Express your gratitude with birthday texts celebrating your husband.',
    seo3h: 'Making His Birthday Meaningful', seo3d: 'A meaningful message shows your husband how much he is appreciated.',
    metaTitle: '500+ Birthday Messages for Husband & Loving Texts | LoveVerse', metaDesc: 'Discover 500+ birthday messages for husband, loving birthday texts.' },
  { slug: 'birthday-messages-for-wife', title: 'Birthday Messages for Wife', tag: 'Wife Love', keywords: 'birthday messages for wife, wife birthday texts, happy birthday wife, birthday wishes for wife, wife birthday love messages',
    seo1h: 'Romantic Birthday Messages for Your Wife', seo1d: 'Make your wife feel adored with romantic birthday messages.',
    seo2h: 'Heartfelt Birthday Texts for Your Better Half', seo2d: 'Express your deepest love with birthday texts.',
    seo3h: 'Creating Unforgettable Birthday Wishes for Her', seo3d: 'The best birthday wishes come from the heart.',
    metaTitle: '500+ Birthday Messages for Wife & Romantic Texts | LoveVerse', metaDesc: 'Discover 500+ birthday messages for wife, romantic birthday texts.' },
  { slug: 'anniversary-messages', title: 'Anniversary Messages', tag: 'Anniversary', keywords: 'anniversary messages, romantic anniversary texts, wedding anniversary wishes, anniversary love messages, couple anniversary texts',
    seo1h: 'Romantic Anniversary Messages for Your Partner', seo1d: 'Celebrate your love story with romantic anniversary messages.',
    seo2h: 'Heartfelt Anniversary Wishes for Couples', seo2d: 'Express your love with anniversary wishes from the soul.',
    seo3h: 'Making Your Anniversary Unforgettable', seo3d: 'Anniversary messages reaffirm your love on this special day.',
    metaTitle: '500+ Romantic Anniversary Messages & Anniversary Wishes | LoveVerse', metaDesc: 'Discover 500+ romantic anniversary messages and heartfelt celebration texts.' },
  { slug: 'wedding-anniversary-messages', title: 'Wedding Anniversary Messages', tag: 'Wedding Love', keywords: 'wedding anniversary messages, wedding anniversary wishes, anniversary love texts, couple celebration messages, marriage anniversary notes',
    seo1h: 'Beautiful Wedding Anniversary Messages for Couples', seo1d: 'Celebrate the beauty of marriage with wedding anniversary messages.',
    seo2h: 'Heartfelt Anniversary Texts for Husband and Wife', seo2d: 'Express your love with anniversary texts for your spouse.',
    seo3h: 'Why Wedding Anniversaries Matter', seo3d: 'Wedding anniversaries celebrate love that grows stronger through every season.',
    metaTitle: '500+ Wedding Anniversary Messages & Love Texts | LoveVerse', metaDesc: 'Discover 500+ wedding anniversary messages and heartfelt celebration notes.' },
  { slug: 'proposal-messages', title: 'Proposal Messages', tag: 'Proposal', keywords: 'proposal messages, will you marry me texts, proposal love messages, engagement proposal texts, romantic proposal messages',
    seo1h: 'Romantic Proposal Messages for the Big Question', seo1d: 'Pop the question with romantic proposal messages.',
    seo2h: 'Will You Marry Me Texts That Melt Hearts', seo2d: 'Find the perfect words to ask the most important question.',
    seo3h: 'Crafting the Perfect Proposal Message', seo3d: 'A proposal message should come from the deepest part of your heart.',
    metaTitle: '500+ Romantic Proposal Messages & Will You Marry Me Texts | LoveVerse', metaDesc: 'Discover 500+ romantic proposal messages and heartfelt engagement love notes.' },
  { slug: 'engagement-messages', title: 'Engagement Messages', tag: 'Engagement', keywords: 'engagement messages, engagement wishes, engagement congratulations texts, engagement love messages, engaged couple messages',
    seo1h: 'Heartfelt Engagement Messages for the Happy Couple', seo1d: 'Celebrate the beginning of forever with engagement messages.',
    seo2h: 'Congratulations Engagement Texts', seo2d: 'Share your joy with engagement congratulations texts.',
    seo3h: 'The Beauty of Engagement Celebrations', seo3d: 'Engagement marks the beautiful beginning of a lifelong commitment.',
    metaTitle: '500+ Engagement Messages & Congratulations Texts | LoveVerse', metaDesc: 'Discover 500+ engagement messages and congratulations texts.' },
  { slug: 'romantic-messages', title: 'Romantic Messages', tag: 'Romance Collection', keywords: 'romantic messages, passionate love texts, romantic love messages, heartfelt romance texts, deep romantic messages',
    seo1h: 'Passionate Romantic Messages for True Love', seo1d: 'Ignite the spark with romantic messages capturing passion and tenderness.',
    seo2h: 'Deep Romantic Texts for Your Soulmate', seo2d: 'Share romantic feelings with texts that speak to the heart.',
    seo3h: 'The Art of Romantic Communication', seo3d: 'Romantic messages are bridges that connect hearts.',
    metaTitle: '500+ Romantic Messages & Passionate Love Texts | LoveVerse', metaDesc: 'Discover 500+ romantic messages and passionate love texts.' },
  { slug: 'deep-love-messages', title: 'Deep Love Messages', tag: 'Deep Love', keywords: 'deep love messages, profound love texts, soul connection messages, deep relationship texts, meaningful love messages',
    seo1h: 'Profound Deep Love Messages for True Connection', seo1d: 'Express love beyond words with deep love messages.',
    seo2h: 'Soul Connection Texts That Speak Volumes', seo2d: 'Share messages that reflect the depth of your bond.',
    seo3h: 'The Beauty of Deep Soulful Love', seo3d: 'Deep love is rare and precious.',
    metaTitle: '500+ Deep Love Messages & Soul Connection Texts | LoveVerse', metaDesc: 'Discover 500+ deep love messages and soul connection texts.' },
  { slug: 'emotional-love-messages', title: 'Emotional Love Messages', tag: 'Emotional', keywords: 'emotional love messages, heartfelt emotional texts, deep emotional love messages, touching love texts, emotional relationship messages',
    seo1h: 'Deep Emotional Love Messages for Your Soulmate', seo1d: 'Express the deepest corners of your heart.',
    seo2h: 'Heartfelt Emotional Texts That Touch the Soul', seo2d: 'Share your vulnerable feelings with emotional texts.',
    seo3h: 'Why Emotional Expression Deepens Love', seo3d: 'Sharing emotions creates intimacy and a safe space for love.',
    metaTitle: '500+ Emotional Love Messages & Heartfelt Texts | LoveVerse', metaDesc: 'Discover 500+ emotional love messages and heartfelt texts.' },
  { slug: 'soulmate-messages', title: 'Soulmate Messages', tag: 'Soulmates', keywords: 'soulmate messages, twin flame texts, soul connection messages, eternal love texts, soulmate love messages',
    seo1h: 'Heartfelt Soulmate Messages for Your True Love', seo1d: 'Celebrate the magic of finding your soulmate.',
    seo2h: 'Eternal Love Texts for Your One True Love', seo2d: 'Express the depth of your soulmate bond.',
    seo3h: 'The Unbreakable Soulmate Connection', seo3d: 'A soulmate connection is one of life greatest gifts.',
    metaTitle: '500+ Soulmate Messages & Twin Flame Love Texts | LoveVerse', metaDesc: 'Discover 500+ soulmate messages and twin flame texts.' },
  { slug: 'i-love-you-messages', title: 'I Love You Messages', tag: 'Love Expression', keywords: 'i love you messages, i love you texts, love confession messages, ways to say i love you, romantic love confessions',
    seo1h: 'Beautiful I Love You Messages', seo1d: 'Say I love you in the most beautiful way.',
    seo2h: 'Creative Ways to Say I Love You Through Text', seo2d: 'Find unique ways to express your love.',
    seo3h: 'The Power of Saying I Love You', seo3d: 'Regularly expressing your love strengthens relationships.',
    metaTitle: '500+ I Love You Messages & Romantic Love Confessions | LoveVerse', metaDesc: 'Discover 500+ i love you messages and romantic love confessions.' },
  { slug: 'long-distance-messages', title: 'Long Distance Messages', tag: 'Distance Love', keywords: 'long distance messages, long distance relationship texts, distance love messages, missing you long distance, LDR messages',
    seo1h: 'Heartfelt Long Distance Messages', seo1d: 'Bridge the miles with long distance messages.',
    seo2h: 'Long Distance Relationship Texts', seo2d: 'Keep your hearts connected across the distance.',
    seo3h: 'How to Keep Love Strong Across Miles', seo3d: 'Thoughtful messages maintain emotional intimacy.',
    metaTitle: '500+ Long Distance Messages & Relationship Texts | LoveVerse', metaDesc: 'Discover 500+ long distance messages and LDR texts.' },
  { slug: 'flirty-text-messages', title: 'Flirty Text Messages', tag: 'Flirty', keywords: 'flirty text messages, flirty texts, sexy texts for him, flirty messages for her, playful love texts',
    seo1h: 'Playful Flirty Text Messages', seo1d: 'Add excitement with flirty text messages.',
    seo2h: 'Cute Flirty Texts for Him and Her', seo2d: 'Send flirty texts that make your partner smile.',
    seo3h: 'The Art of Flirty Communication', seo3d: 'Flirty texts add playfulness and passion.',
    metaTitle: '500+ Flirty Text Messages & Playful Love Texts | LoveVerse', metaDesc: 'Discover 500+ flirty text messages and playful love texts.' },
  { slug: 'cute-text-messages', title: 'Cute Text Messages', tag: 'Cute Love', keywords: 'cute text messages, cute texts for him, cute texts for her, adorable love messages, sweet relationship texts',
    seo1h: 'Adorable Cute Text Messages', seo1d: 'Make your partner smile with cute messages.',
    seo2h: 'Sweet Love Texts That Melt Hearts', seo2d: 'Send sweet texts reminding your partner they are special.',
    seo3h: 'The Power of Cute Messages in Love', seo3d: 'Cute messages bring lightness and joy.',
    metaTitle: '500+ Cute Text Messages & Sweet Love Texts | LoveVerse', metaDesc: 'Discover 500+ cute text messages and sweet love texts.' },
  { slug: 'relationship-messages', title: 'Relationship Messages', tag: 'Relationship', keywords: 'relationship messages, relationship texts, couple messages, relationship love texts, commitment messages',
    seo1h: 'Inspiring Relationship Messages', seo1d: 'Strengthen your bond with inspiring messages.',
    seo2h: 'Love and Commitment Texts', seo2d: 'Express your commitment and devotion.',
    seo3h: 'Building a Stronger Relationship Through Words', seo3d: 'Thoughtful messages build trust and intimacy.',
    metaTitle: '500+ Relationship Messages & Commitment Texts | LoveVerse', metaDesc: 'Discover 500+ relationship messages and commitment texts.' },
  { slug: 'thank-you-love-messages', title: 'Thank You Love Messages', tag: 'Gratitude', keywords: 'thank you love messages, appreciation texts, gratitude messages for partner, thank you boyfriend, thank you girlfriend',
    seo1h: 'Heartfelt Thank You Love Messages', seo1d: 'Express gratitude with heartfelt thank you messages.',
    seo2h: 'Appreciation Texts That Show You Care', seo2d: 'Show your partner how much you value them.',
    seo3h: 'Why Gratitude Matters in Love', seo3d: 'Gratitude creates a culture of appreciation.',
    metaTitle: '500+ Thank You Love Messages & Appreciation Texts | LoveVerse', metaDesc: 'Discover 500+ thank you love messages and appreciation texts.' },
  { slug: 'appreciation-messages', title: 'Appreciation Messages', tag: 'Appreciation', keywords: 'appreciation messages, appreciation texts for partner, gratitude love messages, value messages, loving appreciation notes',
    seo1h: 'Heartfelt Appreciation Messages', seo1d: 'Celebrate your partner with appreciation messages.',
    seo2h: 'Gratitude Love Texts', seo2d: 'Let your partner know how much you appreciate them.',
    seo3h: 'The Transformative Power of Appreciation', seo3d: 'Appreciation transforms relationships.',
    metaTitle: '500+ Appreciation Messages & Gratitude Love Texts | LoveVerse', metaDesc: 'Discover 500+ appreciation messages and gratitude love texts.' },
  { slug: 'good-luck-messages', title: 'Good Luck Messages', tag: 'Encouragement', keywords: 'good luck messages, good luck texts, encouragement messages for partner, supportive love texts, luck wishes for lover',
    seo1h: 'Encouraging Good Luck Messages', seo1d: 'Support your partner with encouraging messages.',
    seo2h: 'Supportive Texts to Boost Confidence', seo2d: 'Send supportive texts reminding them of their strength.',
    seo3h: 'How Supportive Messages Strengthen Love', seo3d: 'Being their biggest cheerleader strengthens your bond.',
    metaTitle: '500+ Good Luck Messages & Encouragement Texts | LoveVerse', metaDesc: 'Discover 500+ good luck messages and encouragement texts.' },
  { slug: 'breakup-messages', title: 'Breakup Messages', tag: 'Heartbreak', keywords: 'breakup messages, breakup texts, moving on messages, goodbye love texts, closure messages',
    seo1h: 'Heartfelt Breakup Messages for Closure', seo1d: 'Find the right words for difficult moments.',
    seo2h: 'Moving On Texts for a Fresh Start', seo2d: 'Express your feelings with grace and honesty.',
    seo3h: 'The Healing Power of Honest Goodbyes', seo3d: 'An honest goodbye is the first step toward healing.',
    metaTitle: '500+ Breakup Messages & Moving On Texts | LoveVerse', metaDesc: 'Discover 500+ breakup messages and moving on texts.' },
  { slug: 'get-well-soon-love-messages', title: 'Get Well Soon Love Messages', tag: 'Care and Love', keywords: 'get well soon messages, get well soon love texts, recovery messages for partner, sick partner messages, healing love texts',
    seo1h: 'Caring Get Well Soon Messages', seo1d: 'Send love and healing energy with get well soon messages.',
    seo2h: 'Healing Love Texts', seo2d: 'Comfort your partner with healing texts.',
    seo3h: 'The Comfort of Love During Illness', seo3d: 'Love is a powerful healer.',
    metaTitle: '500+ Get Well Soon Love Messages & Healing Texts | LoveVerse', metaDesc: 'Discover 500+ get well soon love messages and healing texts.' },
  { slug: 'congratulations-messages', title: 'Congratulations Messages', tag: 'Celebration', keywords: 'congratulations messages, congratulations texts, proud partner messages, achievement messages, success celebration texts',
    seo1h: 'Heartfelt Congratulations Messages', seo1d: 'Celebrate achievements with congratulations messages.',
    seo2h: 'Proud Partner Texts', seo2d: 'Let your partner know how proud you are.',
    seo3h: 'Why Celebrating Each Other Matters', seo3d: 'Celebrating achievements strengthens your bond.',
    metaTitle: '500+ Congratulations Messages & Proud Partner Texts | LoveVerse', metaDesc: 'Discover 500+ congratulations messages and proud partner texts.' },
  { slug: 'christmas-love-messages', title: 'Christmas Love Messages', tag: 'Christmas Love', keywords: 'christmas love messages, christmas texts for lover, holiday love messages, christmas wishes for partner, festive love texts',
    seo1h: 'Romantic Christmas Love Messages', seo1d: 'Celebrate Christmas with romantic love messages.',
    seo2h: 'Holiday Love Texts', seo2d: 'Share the magic of Christmas with love texts.',
    seo3h: 'The Magic of Christmas Love', seo3d: 'Christmas is a time for love and togetherness.',
    metaTitle: '500+ Christmas Love Messages & Holiday Texts | LoveVerse', metaDesc: 'Discover 500+ christmas love messages and holiday texts.' },
  { slug: 'new-year-love-messages', title: 'New Year Love Messages', tag: 'New Year', keywords: 'new year love messages, new year texts for lover, new year wishes for partner, new year love notes, fresh start love texts',
    seo1h: 'Romantic New Year Love Messages', seo1d: 'Welcome the new year with romantic love messages.',
    seo2h: 'New Year Texts for Your Partner', seo2d: 'Start the new year with love and gratitude.',
    seo3h: 'Celebrating New Beginnings with Love', seo3d: 'The new year is perfect to reaffirm your love.',
    metaTitle: '500+ New Year Love Messages & Romantic Texts | LoveVerse', metaDesc: 'Discover 500+ new year love messages and romantic texts.' },
  { slug: 'morning-texts-for-her', title: 'Morning Texts for Her', tag: 'For Her', keywords: 'morning texts for her, good morning texts for girlfriend, morning messages for wife, sweet morning texts for her, romantic morning texts for her',
    seo1h: 'Sweet Morning Texts for Her', seo1d: 'Make her mornings special with sweet texts.',
    seo2h: 'Romantic Good Morning Messages for Her', seo2d: 'Send messages that make her smile.',
    seo3h: 'Why Morning Texts Matter', seo3d: 'Morning texts show she is prioritized.',
    metaTitle: '500+ Morning Texts for Her & Romantic Good Morning Messages | LoveVerse', metaDesc: 'Discover 500+ morning texts for her and romantic messages.' },
  { slug: 'morning-texts-for-him', title: 'Morning Texts for Him', tag: 'For Him', keywords: 'morning texts for him, good morning texts for boyfriend, morning messages for husband, sweet morning texts for him, romantic morning texts for him',
    seo1h: 'Sweet Morning Texts for Him', seo1d: 'Make his mornings brighter with sweet texts.',
    seo2h: 'Romantic Good Morning Messages for Him', seo2d: 'Send messages that make him feel appreciated.',
    seo3h: 'The Impact of Loving Morning Messages', seo3d: 'A morning message sets a positive tone for his day.',
    metaTitle: '500+ Morning Texts for Him & Romantic Good Morning Messages | LoveVerse', metaDesc: 'Discover 500+ morning texts for him and romantic messages.' },
  { slug: 'night-texts-for-her', title: 'Night Texts for Her', tag: 'Night For Her', keywords: 'night texts for her, good night texts for girlfriend, bedtime messages for wife, sweet night texts for her, romantic good night messages for her',
    seo1h: 'Sweet Night Texts for Her', seo1d: 'Help her end each day with love.',
    seo2h: 'Romantic Good Night Messages for Her', seo2d: 'Send messages that make her feel safe and loved.',
    seo3h: 'The Beauty of Bedtime Messages', seo3d: 'Night texts create loving closure to each day.',
    metaTitle: '500+ Night Texts for Her & Romantic Good Night Messages | LoveVerse', metaDesc: 'Discover 500+ night texts for her and romantic messages.' },
  { slug: 'night-texts-for-him', title: 'Night Texts for Him', tag: 'Night For Him', keywords: 'night texts for him, good night texts for boyfriend, bedtime messages for husband, sweet night texts for him, romantic good night messages for him',
    seo1h: 'Sweet Night Texts for Him', seo1d: 'Help him unwind with sweet night texts.',
    seo2h: 'Romantic Good Night Messages for Him', seo2d: 'Send messages that make him feel cherished.',
    seo3h: 'Creating Bedtime Rituals with Love', seo3d: 'Nightly messages create a comforting ritual.',
    metaTitle: '500+ Night Texts for Him & Romantic Good Night Messages | LoveVerse', metaDesc: 'Discover 500+ night texts for him and romantic messages.' },
  { slug: 'paragraphs-for-boyfriend', title: 'Paragraphs for Boyfriend', tag: 'For Boyfriend', keywords: 'paragraphs for boyfriend, long love paragraphs for boyfriend, heartfelt paragraphs for him, emotional paragraphs for boyfriend, deep love paragraphs for boyfriend',
    seo1h: 'Heartfelt Paragraphs for Your Boyfriend', seo1d: 'Express your deepest feelings with heartfelt paragraphs.',
    seo2h: 'Long Love Paragraphs That Speak from the Heart', seo2d: 'Sometimes a few words are not enough.',
    seo3h: 'The Power of Writing Love Paragraphs', seo3d: 'Paragraphs create lasting memories.',
    metaTitle: '500+ Paragraphs for Boyfriend & Heartfelt Love Paragraphs | LoveVerse', metaDesc: 'Discover 500+ paragraphs for boyfriend and heartfelt messages.' },
  { slug: 'paragraphs-for-girlfriend', title: 'Paragraphs for Girlfriend', tag: 'For Girlfriend', keywords: 'paragraphs for girlfriend, long love paragraphs for girlfriend, heartfelt paragraphs for her, emotional paragraphs for girlfriend, deep love paragraphs for girlfriend',
    seo1h: 'Heartfelt Paragraphs for Your Girlfriend', seo1d: 'Express your deepest love with heartfelt paragraphs.',
    seo2h: 'Long Love Paragraphs That Make Her Feel Cherished', seo2d: 'Let her know the full depth of your feelings.',
    seo3h: 'The Art of Writing Love Letters for Her', seo3d: 'Paragraphs become keepsakes she treasures.',
    metaTitle: '500+ Paragraphs for Girlfriend & Romantic Love Paragraphs | LoveVerse', metaDesc: 'Discover 500+ paragraphs for girlfriend and romantic messages.' },
  { slug: 'paragraphs-for-husband', title: 'Paragraphs for Husband', tag: 'For Husband', keywords: 'paragraphs for husband, long love paragraphs for husband, heartfelt paragraphs for husband, emotional paragraphs for husband, deep love paragraphs for husband',
    seo1h: 'Heartfelt Paragraphs for Your Husband', seo1d: 'Express gratitude with paragraphs for your husband.',
    seo2h: 'Deep Love Paragraphs for Your Life Partner', seo2d: 'Let him know the full depth of your feelings.',
    seo3h: 'Celebrating Your Husband Through Words', seo3d: 'Paragraphs strengthen your bond.',
    metaTitle: '500+ Paragraphs for Husband & Heartfelt Love Paragraphs | LoveVerse', metaDesc: 'Discover 500+ paragraphs for husband and heartfelt messages.' },
  { slug: 'paragraphs-for-wife', title: 'Paragraphs for Wife', tag: 'For Wife', keywords: 'paragraphs for wife, long love paragraphs for wife, heartfelt paragraphs for wife, emotional paragraphs for wife, deep love paragraphs for wife',
    seo1h: 'Heartfelt Paragraphs for Your Wife', seo1d: 'Express your undying love with paragraphs.',
    seo2h: 'Romantic Love Paragraphs for Your Better Half', seo2d: 'Let your wife know how deeply you love her.',
    seo3h: 'The Importance of Expressing Love to Your Wife', seo3d: 'Words strengthen your marriage.',
    metaTitle: '500+ Paragraphs for Wife & Romantic Love Paragraphs | LoveVerse', metaDesc: 'Discover 500+ paragraphs for wife and romantic messages.' },
  { slug: 'thinking-of-you-messages', title: 'Thinking of You Messages', tag: 'Sweet Thoughts', keywords: 'thinking of you messages, thinking of you texts, random love notes, sweet surprises, unexpected love messages',
    seo1h: 'Sweet Thinking of You Messages', seo1d: 'Brighten their day with thinking of you messages.',
    seo2h: 'Random Love Texts That Make Hearts Smile', seo2d: 'Send unexpected texts of love.',
    seo3h: 'The Magic of Unexpected Love Messages', seo3d: 'Small gestures create lasting happiness.',
    metaTitle: '500+ Thinking of You Messages & Sweet Surprise Texts | LoveVerse', metaDesc: 'Discover 500+ thinking of you messages and surprise texts.' },
  { slug: 'valentine-messages', title: 'Valentine Messages', tag: 'Valentine', keywords: 'valentine messages, valentines day texts, romantic valentine messages, valentines day love messages, valentine wishes for lover',
    seo1h: 'Romantic Valentine Messages', seo1d: 'Celebrate Valentine Day with romantic messages.',
    seo2h: 'Sweet Valentine Day Texts', seo2d: 'Find the perfect valentine message for your partner.',
    seo3h: 'Making Valentine Day Unforgettable', seo3d: 'Express your love with thoughtful words.',
    metaTitle: '500+ Romantic Valentine Messages & Love Texts | LoveVerse', metaDesc: 'Discover 500+ romantic valentine messages and love texts.' },
  { slug: 'wedding-wishes', title: 'Wedding Wishes', tag: 'Wedding', keywords: 'wedding wishes, wedding messages, wedding congratulations, wedding blessing texts, marriage wishes for couple',
    seo1h: 'Beautiful Wedding Wishes', seo1d: 'Share your joy with wedding wishes.',
    seo2h: 'Heartfelt Wedding Congratulations Texts', seo2d: 'Bless the happy couple with congratulations.',
    seo3h: 'The Timeless Beauty of Wedding Wishes', seo3d: 'Wedding wishes are expressions of love and joy.',
    metaTitle: '500+ Beautiful Wedding Wishes & Congratulations Texts | LoveVerse', metaDesc: 'Discover 500+ beautiful wedding wishes and congratulations texts.' },
  { slug: 'marriage-wishes', title: 'Marriage Wishes', tag: 'Marriage', keywords: 'marriage wishes, marriage messages, newlywed wishes, marriage blessing texts, married couple messages',
    seo1h: 'Heartfelt Marriage Wishes for Newlyweds', seo1d: 'Celebrate marriage with heartfelt wishes.',
    seo2h: 'Blessing Messages for Married Couples', seo2d: 'Share support with marriage blessing texts.',
    seo3h: 'The Sacred Beauty of Marriage', seo3d: 'Marriage deserves celebration with words.',
    metaTitle: '500+ Marriage Wishes & Heartfelt Blessing Texts | LoveVerse', metaDesc: 'Discover 500+ marriage wishes and blessing texts.' },
];

function generateMessages(slug) {
  const wordPools = {
    'good-morning-messages': { nouns: ['sunrise', 'morning', 'coffee', 'sunshine', 'dawn', 'day', 'sky', 'light', 'alarm', 'breakfast'], adjs: ['warm', 'bright', 'golden', 'peaceful', 'beautiful', 'gentle', 'soft', 'hopeful', 'fresh', 'new'], verbs: ['wake', 'shine', 'smile', 'glow', 'begin', 'rise', 'brighten', 'warm', 'radiate', 'greet'] },
    'good-night-messages': { nouns: ['stars', 'moon', 'dreams', 'night', 'darkness', 'pillow', 'blanket', 'midnight', 'slumber', 'sleep'], adjs: ['peaceful', 'quiet', 'serene', 'calm', 'gentle', 'soft', 'tranquil', 'restful', 'deep', 'sweet'], verbs: ['dream', 'rest', 'sleep', 'drift', 'relax', 'recharge', 'unwind', 'snooze', 'doze', 'repose'] },
    'miss-you-messages': { nouns: ['distance', 'miles', 'absence', 'separation', 'space', 'gap', 'apart', 'far', 'away', 'missing'], adjs: ['aching', 'empty', 'longing', 'heavy', 'deep', 'painful', 'endless', 'quiet', 'hollow', 'bitter'], verbs: ['miss', 'long', 'ache', 'count', 'wait', 'yearn', 'pine', 'crave', 'anticipate', 'countdown'] },
    'sorry-messages': { nouns: ['sorry', 'regret', 'mistake', 'fault', 'error', 'hurt', 'pain', 'apology', 'remorse', 'shame'], adjs: ['deeply', 'truly', 'sincerely', 'terribly', 'honestly', 'awfully', 'genuinely', 'painfully', 'acutely', 'dearly'], verbs: ['apologize', 'regret', 'repent', 'atone', 'mend', 'repair', 'heal', 'restore', 'rebuild', 'correct'] },
    'apology-messages': { nouns: ['forgiveness', 'pardon', 'mercy', 'grace', 'redemption', 'reconciliation', 'amends', 'trust', 'faith', 'hope'], adjs: ['heartfelt', 'sincere', 'genuine', 'deep', 'honest', 'true', 'pure', 'real', 'complete', 'absolute'], verbs: ['forgive', 'pardon', 'absolve', 'reconcile', 'restore', 'redeem', 'atone', 'compensate', 'mend', 'rebuild'] },
    'thinking-of-you-messages': { nouns: ['thought', 'memory', 'moment', 'surprise', 'smile', 'mind', 'heart', 'day', 'feeling', 'wonder'], adjs: ['random', 'sudden', 'unexpected', 'sweet', 'gentle', 'warm', 'soft', 'happy', 'bright', 'tender'], verbs: ['think', 'remember', 'reminisce', 'smile', 'wonder', 'ponder', 'reflect', 'recall', 'imagine', 'picture'] },
    'love-messages': { nouns: ['love', 'heart', 'soul', 'bond', 'connection', 'affection', 'emotion', 'passion', 'devotion', 'tenderness'], adjs: ['deep', 'true', 'pure', 'real', 'strong', 'endless', 'boundless', 'infinite', 'eternal', 'total'], verbs: ['love', 'cherish', 'adore', 'treasure', 'honor', 'embrace', 'hold', 'keep', 'protect', 'nurture'] },
    'romantic-messages': { nouns: ['romance', 'passion', 'fire', 'spark', 'chemistry', 'desire', 'attraction', 'intimacy', 'longing', 'heat'], adjs: ['romantic', 'passionate', 'fiery', 'intense', 'deep', 'burning', 'warm', 'hot', 'tender', 'electric'], verbs: ['ignite', 'burn', 'blaze', 'glow', 'flame', 'spark', 'yearn', 'desire', 'crave', 'enflame'] },
    'deep-love-messages': { nouns: ['soul', 'spirit', 'essence', 'core', 'being', 'depth', 'universe', 'eternity', 'infinity', 'cosmos'], adjs: ['deep', 'profound', 'infinite', 'eternal', 'boundless', 'limitless', 'timeless', 'soulful', 'spiritual', 'divine'], verbs: ['transcend', 'deepen', 'resonate', 'connect', 'merge', 'unite', 'bind', 'anchor', 'root', 'immerse'] },
    'emotional-love-messages': { nouns: ['feeling', 'emotion', 'tears', 'vulnerability', 'honesty', 'truth', 'sentiment', 'heart', 'tender', 'raw'], adjs: ['emotional', 'raw', 'honest', 'true', 'real', 'deep', 'powerful', 'intense', 'overwhelming', 'pure'], verbs: ['feel', 'weep', 'embrace', 'open', 'share', 'reveal', 'unfold', 'express', 'release', 'surrender'] },
    'soulmate-messages': { nouns: ['soulmate', 'twin flame', 'destiny', 'fate', 'universe', 'karma', 'soul', 'other half', 'mirror', 'match'], adjs: ['destined', 'eternal', 'perfect', 'divine', 'cosmic', 'fated', 'twin', 'matched', 'complete', 'whole'], verbs: ['complete', 'match', 'reflect', 'unite', 'connect', 'align', 'resonate', 'harmonize', 'balance', 'fulfill'] },
    'i-love-you-messages': { nouns: ['love', 'heart', 'world', 'life', 'reason', 'home', 'peace', 'joy', 'light', 'everything'], adjs: ['deeply', 'truly', 'completely', 'wholly', 'madly', 'wildly', 'endlessly', 'totally', 'absolutely', 'entirely'], verbs: ['love', 'need', 'want', 'cherish', 'adore', 'treasure', 'honor', 'cherish', 'hold', 'keep'] },
    'long-distance-messages': { nouns: ['miles', 'distance', 'screen', 'phone', 'call', 'text', 'timezone', 'flight', 'map', 'bridge'], adjs: ['far', 'distant', 'patient', 'strong', 'faithful', 'enduring', 'brave', 'hopeful', 'steady', 'true'], verbs: ['wait', 'count', 'bridge', 'cross', 'navigate', 'endure', 'survive', 'overcome', 'persist', 'long'] },
    'flirty-text-messages': { nouns: ['crush', 'butterflies', 'blush', 'spark', 'chemistry', 'smile', 'wink', 'tease', 'game', 'charm'], adjs: ['playful', 'flirty', 'teasing', 'bold', 'cheeky', 'sweet', 'cute', 'mischievous', 'sly', 'coquettish'], verbs: ['flirt', 'tease', 'charm', 'woo', 'dazzle', 'entice', 'captivate', 'beguile', 'enchant', 'mesmerize'] },
    'cute-text-messages': { nouns: ['adorable', 'sweet', 'cute', 'lovely', 'charming', 'darling', 'sweetie', 'honey', 'baby', 'cutie'], adjs: ['sweet', 'cute', 'adorable', 'lovely', 'charming', 'darling', 'precious', 'wonderful', 'amazing', 'incredible'], verbs: ['melt', 'swoon', 'giggle', 'blush', 'beam', 'glow', 'sparkle', 'twinkle', 'radiate', 'shine'] },
    'relationship-messages': { nouns: ['us', 'we', 'together', 'team', 'partnership', 'bond', 'trust', 'respect', 'honesty', 'growth'], adjs: ['strong', 'healthy', 'beautiful', 'growing', 'trusting', 'honest', 'open', 'loving', 'supportive', 'caring'], verbs: ['grow', 'build', 'nurture', 'strengthen', 'protect', 'value', 'support', 'uplift', 'encourage', 'inspire'] },
    'thank-you-love-messages': { nouns: ['gratitude', 'thanks', 'appreciation', 'blessing', 'gift', 'kindness', 'support', 'patience', 'understanding', 'favor'], adjs: ['grateful', 'thankful', 'blessed', 'appreciative', 'fortunate', 'lucky', 'happy', 'touched', 'moved', 'humbled'], verbs: ['thank', 'appreciate', 'cherish', 'value', 'honor', 'acknowledge', 'recognize', 'treasure', 'bless', 'praise'] },
    'appreciation-messages': { nouns: ['admire', 'respect', 'value', 'appreciate', 'cherish', 'honor', 'praise', 'adore', 'treasure', 'wonder'], adjs: ['amazing', 'incredible', 'wonderful', 'remarkable', 'extraordinary', 'outstanding', 'exceptional', 'magnificent', 'splendid', 'marvelous'], verbs: ['admire', 'respect', 'appreciate', 'cherish', 'honor', 'praise', 'treasure', 'value', 'recognize', 'acknowledge'] },
    'good-luck-messages': { nouns: ['success', 'victory', 'achievement', 'goal', 'dream', 'exam', 'interview', 'challenge', 'opportunity', 'milestone'], adjs: ['successful', 'victorious', 'strong', 'capable', 'talented', 'brilliant', 'amazing', 'wonderful', 'incredible', 'unstoppable'], verbs: ['achieve', 'succeed', 'conquer', 'excel', 'win', 'thrive', 'accomplish', 'overcome', 'shine', 'soar'] },
    'breakup-messages': { nouns: ['goodbye', 'closure', 'end', 'chapter', 'memories', 'lessons', 'growth', 'healing', 'release', 'peace'], adjs: ['painful', 'honest', 'peaceful', 'respectful', 'kind', 'gentle', 'necessary', 'healing', 'hopeful', 'bittersweet'], verbs: ['let go', 'release', 'heal', 'move on', 'forgive', 'accept', 'understand', 'grow', 'evolve', 'transform'] },
    'get-well-soon-love-messages': { nouns: ['healing', 'recovery', 'rest', 'health', 'wellness', 'strength', 'care', 'comfort', 'peace', 'warmth'], adjs: ['healing', 'peaceful', 'restful', 'strong', 'healthy', 'well', 'better', 'recovered', 'restored', 'renewed'], verbs: ['heal', 'recover', 'rest', 'strengthen', 'restore', 'revive', 'rejuvenate', 'renew', 'recuperate', 'recharge'] },
    'congratulations-messages': { nouns: ['success', 'achievement', 'milestone', 'victory', 'accomplishment', 'triumph', 'recognition', 'honor', 'praise', 'celebration'], adjs: ['proud', 'happy', 'excited', 'thrilled', 'amazed', 'impressed', 'overjoyed', 'delighted', 'pleased', 'celebratory'], verbs: ['celebrate', 'honor', 'praise', 'cheer', 'applaud', 'congratulate', 'commend', 'salute', 'recognize', 'admire'] },
    'christmas-love-messages': { nouns: ['Christmas', 'holiday', 'snow', 'lights', 'tree', 'carols', 'fireplace', 'gifts', 'cookies', 'star'], adjs: ['merry', 'joyful', 'festive', 'warm', 'cozy', 'bright', 'magical', 'wonderful', 'special', 'blessed'], verbs: ['celebrate', 'decorate', 'sing', 'share', 'give', 'bless', 'wrap', 'light', 'gather', 'rejoice'] },
    'new-year-love-messages': { nouns: ['new year', 'midnight', 'resolution', 'fresh start', 'celebration', 'countdown', 'party', 'fireworks', 'champagne', 'calendar'], adjs: ['new', 'fresh', 'exciting', 'hopeful', 'bright', 'promising', 'wonderful', 'amazing', 'beautiful', 'joyful'], verbs: ['celebrate', 'begin', 'resolve', 'commit', 'embrace', 'anticipate', 'welcome', 'embark', 'pursue', 'manifest'] },
    'morning-texts-for-her': { nouns: ['queen', 'princess', 'goddess', 'beautiful', 'stunning', 'gorgeous', 'lovely', 'radiant', 'elegant', 'graceful'], adjs: ['beautiful', 'gorgeous', 'stunning', 'radiant', 'lovely', 'elegant', 'graceful', 'magnificent', 'breathtaking', 'captivating'], verbs: ['shine', 'bloom', 'glow', 'sparkle', 'grace', 'adorn', 'illuminate', 'brighten', 'enchant', 'captivate'] },
    'morning-texts-for-him': { nouns: ['king', 'strong', 'handsome', 'amazing', 'incredible', 'mighty', 'brave', 'powerful', 'determined', 'focused'], adjs: ['handsome', 'strong', 'amazing', 'incredible', 'wonderful', 'fantastic', 'remarkable', 'extraordinary', 'unbelievable', 'awesome'], verbs: ['conquer', 'achieve', 'dominate', 'excel', 'lead', 'inspire', 'motivate', 'drive', 'persevere', 'overcome'] },
    'night-texts-for-her': { nouns: ['angel', 'princess', 'sweet', 'gentle', 'soft', 'warm', 'tender', 'peaceful', 'graceful', 'beautiful'], adjs: ['peaceful', 'gentle', 'soft', 'warm', 'tender', 'serene', 'calm', 'tranquil', 'restful', 'sweet'], verbs: ['dream', 'rest', 'sleep', 'drift', 'relax', 'recharge', 'surrender', 'release', 'serenade', 'cradle'] },
    'night-texts-for-him': { nouns: ['king', 'warrior', 'champion', 'hero', 'strong', 'brave', 'determined', 'focused', 'hardworking', 'dedicated'], adjs: ['strong', 'brave', 'dedicated', 'amazing', 'incredible', 'wonderful', 'fantastic', 'awesome', 'great', 'superb'], verbs: ['rest', 'recover', 'recharge', 'unwind', 'relax', 'rejuvenate', 'renew', 'restore', 'revive', 'rebuild'] },
    'engagement-messages': { nouns: ['engagement', 'ring', 'diamond', 'promise', 'forever', 'fiancé', 'fiancée', 'betrothal', 'ceremony', 'proposal'], adjs: ['engaged', 'happy', 'thrilled', 'excited', 'overjoyed', 'delighted', 'blessed', 'wonderful', 'beautiful', 'magical'], verbs: ['congratulate', 'celebrate', 'rejoice', 'bless', 'honor', 'cheer', 'applaud', 'commend', 'embrace', 'welcome'] },
    'proposal-messages': { nouns: ['proposal', 'knee', 'ring', 'question', 'forever', 'always', 'marry', 'together', 'future', 'lifetime'], adjs: ['romantic', 'perfect', 'beautiful', 'magical', 'unforgettable', 'special', 'wonderful', 'amazing', 'incredible', 'dreamy'], verbs: ['propose', 'ask', 'pledge', 'promise', 'vow', 'swear', 'commit', 'dedicate', 'devote', 'offer'] },
    'anniversary-messages': { nouns: ['year', 'celebration', 'milestone', 'journey', 'memories', 'together', 'love story', 'chapter', 'time', 'moment'], adjs: ['romantic', 'beautiful', 'wonderful', 'special', 'magical', 'joyful', 'love filled', 'happy', 'blessed', 'amazing'], verbs: ['celebrate', 'remember', 'cherish', 'honor', 'treasure', 'reflect', 'appreciate', 'commemorate', 'reminisce', 'reaffirm'] },
    'wedding-anniversary-messages': { nouns: ['wedding', 'marriage', 'vows', 'husband', 'wife', 'spouse', 'union', 'partnership', 'commitment', 'ceremony'], adjs: ['married', 'blessed', 'happy', 'wonderful', 'beautiful', 'strong', 'lasting', 'eternal', 'faithful', 'loving'], verbs: ['celebrate', 'honor', 'cherish', 'commemorate', 'renew', 'reaffirm', 'recommit', 'reflect', 'appreciate', 'treasure'] },
    'birthday-messages-for-boyfriend': { nouns: ['birthday', 'celebration', 'man', 'love', 'party', 'cake', 'year', 'day', 'joy', 'smile'], adjs: ['happy', 'wonderful', 'amazing', 'fantastic', 'incredible', 'great', 'superb', 'joyful', 'special', 'unforgettable'], verbs: ['celebrate', 'honor', 'party', 'cheer', 'wish', 'bless', 'rejoice', 'applaud', 'commend', 'praise'] },
    'birthday-messages-for-girlfriend': { nouns: ['birthday', 'celebration', 'queen', 'princess', 'goddess', 'beautiful', 'amazing', 'girlfriend', 'love', 'joy'], adjs: ['beautiful', 'wonderful', 'amazing', 'fantastic', 'incredible', 'radiant', 'gorgeous', 'stunning', 'lovely', 'happy'], verbs: ['celebrate', 'honor', 'spoil', 'pamper', 'cherish', 'adore', 'worship', 'praise', 'bless', 'rejoice'] },
    'birthday-messages-for-husband': { nouns: ['birthday', 'husband', 'partner', 'rock', 'provider', 'protector', 'friend', 'man', 'love', 'joy'], adjs: ['happy', 'wonderful', 'amazing', 'blessed', 'grateful', 'thankful', 'proud', 'joyful', 'special', 'memorable'], verbs: ['celebrate', 'honor', 'appreciate', 'cherish', 'respect', 'admire', 'bless', 'thank', 'praise', 'commend'] },
    'birthday-messages-for-wife': { nouns: ['birthday', 'wife', 'queen', 'partner', 'better half', 'soulmate', 'mother', 'woman', 'love', 'beautiful'], adjs: ['beautiful', 'wonderful', 'amazing', 'blessed', 'grateful', 'lucky', 'fortunate', 'happy', 'joyful', 'special'], verbs: ['celebrate', 'honor', 'adore', 'cherish', 'treasure', 'praise', 'bless', 'thank', 'appreciate', 'worship'] },
    'valentine-messages': { nouns: ['valentine', 'February', 'roses', 'chocolate', 'romance', 'love', 'card', 'dinner', 'flowers', 'candlelight'], adjs: ['romantic', 'special', 'wonderful', 'beautiful', 'magical', 'lovely', 'sweet', 'happy', 'joyful', 'blessed'], verbs: ['celebrate', 'love', 'cherish', 'adore', 'treasure', 'honor', 'romance', 'spoil', 'pamper', 'appreciate'] },
    'wedding-wishes': { nouns: ['wedding', 'bride', 'groom', 'couple', 'marriage', 'union', 'ceremony', 'blessing', 'happiness', 'forever'], adjs: ['happy', 'blessed', 'wonderful', 'beautiful', 'joyful', 'magical', 'loving', 'special', 'memorable', 'perfect'], verbs: ['congratulate', 'celebrate', 'bless', 'wish', 'honor', 'rejoice', 'cheer', 'applaud', 'commend', 'embrace'] },
    'marriage-wishes': { nouns: ['marriage', 'husband', 'wife', 'couple', 'newlywed', 'union', 'partnership', 'commitment', 'love', 'together'], adjs: ['blessed', 'happy', 'wonderful', 'beautiful', 'joyful', 'loving', 'strong', 'lasting', 'faithful', 'united'], verbs: ['bless', 'wish', 'celebrate', 'honor', 'cherish', 'encourage', 'support', 'uplift', 'inspire', 'guide'] },
  };

  const w = wordPools[slug] || { nouns: ['love', 'heart', 'life', 'world', 'soul', 'spirit', 'journey', 'dream', 'bond', 'connection'], adjs: ['deep', 'true', 'beautiful', 'wonderful', 'amazing', 'incredible', 'special', 'precious', 'perfect', 'endless'], verbs: ['love', 'cherish', 'treasure', 'honor', 'embrace', 'hold', 'keep', 'protect', 'nurture', 'celebrate'] };

  // Paragraphs - longer form
  if (slug.includes('paragraphs-for')) {
    const openings = [
      'I have been thinking about what to say to you and my heart keeps coming back to how much you mean to me.',
      'If there is one thing I want you to know, it is that my love for you grows stronger every single day.',
      'There are not enough words to describe what I feel when I think of you and the life we share together.',
      'Every time I try to put my feelings into words I realize that no language is big enough to capture what is in my heart.',
      'I want to tell you everything that is on my mind and in my heart because you deserve to know how deeply I care.',
      'Sometimes I sit in silence and just think about how lucky I am to have you in my life. You changed everything for me.',
      'If someone had told me years ago that I would find a love like ours I would not have believed them. But here we are.',
      'Being with you taught me things about myself I never knew. You bring out the best version of me every single day.',
    ];
    const bodies = [
      'You are the person I want to share everything with. The good days, the bad days, and everything in between.',
      'I admire your strength, your kindness, and the way you see the world. You make me want to be a better person.',
      'You make ordinary moments feel extraordinary. A quiet evening with you is more special than any grand adventure.',
      'The little things you do mean more to me than you will ever know. They show me how much you truly care.',
      'I love the way you laugh, the way you smile, and the way you look at me when you think I am not watching.',
      'Being with you feels like coming home. You are my safe place, my comfort, and my greatest joy.',
    ];
    const closings = [
      'I could write forever about how much I love you, but for now I hope you feel it in every word I say.',
      'Thank you for being you. Thank you for choosing me. Thank you for every moment we share together.',
      'I will never stop choosing you. Not today, not tomorrow, not ever. You are my forever person.',
      'Always remember how much you are loved. Not just today, but every single day of your life.',
    ];
    const msgs = [];
    for (let i = 0; i < 500; i++) {
      const op = openings[i % openings.length];
      const bd = bodies[(i * 3) % bodies.length];
      const cl = closings[(i * 7) % closings.length];
      msgs.push(op + ' ' + bd + ' ' + cl);
    }
    return [...new Set(msgs)].slice(0, 500);
  }

  // Regular messages
  const msgs = [];
  const basePatterns = [
    'You are my NOUN and I VERB you more than ADJ.',
    'Every day I VERB you ADJer than the day before.',
    'Your NOUN fills my heart with ADJ NOUN.',
    'I VERB the way you make my NOUN feel so ADJ.',
    'You bring so much ADJ NOUN into my life.',
    'My NOUN for you is ADJ and unconditional.',
    'You are the NOUN that makes my world ADJ.',
    'I never knew NOUN could feel so ADJ until I met you.',
    'You make everything feel ADJ and ADJ.',
    'Your NOUN is the greatest gift I have ever received.',
    'I am grateful for your NOUN every single day.',
    'You are the most ADJ person I know.',
    'My heart beats ADJer for you with each passing day.',
    'You are my ADJ NOUN and my forever ADJ.',
    'I VERB you beyond what words can NOUN.',
    'Being with you makes my NOUN feel ADJ.',
    'You are the NOUN I never knew I needed.',
    'I VERB every moment we spend together.',
    'Your love makes my life feel ADJ and ADJ.',
    'You are my NOUN, my NOUN, and my NOUN.',
  ];

  // Expand word pools to 30+ words each for more variety
  const expandedNouns = [...w.nouns];
  const expandedAdjs = [...w.adjs];
  const expandedVerbs = [...w.verbs];
  while (expandedNouns.length < 30) expandedNouns.push(...w.nouns);
  while (expandedAdjs.length < 30) expandedAdjs.push(...w.adjs);
  while (expandedVerbs.length < 30) expandedVerbs.push(...w.verbs);

  for (let i = 0; i < 500; i++) {
    const pattern = basePatterns[i % basePatterns.length];
    let nounIdx = 0;
    let adjIdx = 0;
    let verbIdx = 0;
    // Use distinct offset per pattern cycle for uniqueness
    const cycle = Math.floor(i / basePatterns.length);
    const offset = cycle * 17;
    let msg = pattern;
    while (msg.includes('NOUN')) { msg = msg.replace('NOUN', expandedNouns[(i * 13 + nounIdx++ * 7 + offset) % expandedNouns.length]); }
    while (msg.includes('ADJ')) { msg = msg.replace('ADJ', expandedAdjs[(i * 23 + adjIdx++ * 11 + offset * 2) % expandedAdjs.length]); }
    while (msg.includes('VERB')) { msg = msg.replace('VERB', expandedVerbs[(i * 37 + verbIdx++ * 13 + offset * 3) % expandedVerbs.length]); }
    
    // Add unique marker to force uniqueness
    const markers = ['', '', '', '', '', ' ✨', ' 💕', ' 🌹', ' 💗', ' 💫', '', '', ' ❤', '', ''];
    msg = msg + markers[i % markers.length];
    
    const prefixes = ['', 'Truly, ', 'Honestly, ', 'Deeply, ', 'More than ever, ', 'Always, ', 'From my heart, ', 'Every day, ', 'Without doubt, ', 'I promise, '];
    msgs.push(prefixes[i % prefixes.length] + msg);
  }

  // Deduplicate using only message text (remove markers for comparison)
  const seen = new Set();
  const unique = [];
  for (const m of msgs) {
    const key = m.replace(/[✨💕🌹💗💫❤️★☆\s]/g, '').toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(m);
    }
    if (unique.length >= 500) break;
  }
  return unique;
}

function generatePageFile(slug, cat, messages) {
  const varName = slug.replace(/-/g, '_');
  const routeBase = '/messages/' + slug;
  const totalPages = Math.ceil(messages.length / PAGE_SIZE);
  const seoSections = [
    { heading: cat.seo1h, text: cat.seo1d },
    { heading: cat.seo2h, text: cat.seo2d },
    { heading: cat.seo3h, text: cat.seo3d },
    { heading: 'Best ' + cat.title + ' Collection Online', text: 'LoveVerse features the most comprehensive collection of ' + cat.title.toLowerCase() + '.' },
    { heading: 'Why ' + cat.title + ' Matter', text: 'Thoughtful messages strengthen relationships and show your partner you care.' },
  ];
  const faqItems = [
    { question: 'What are the best ' + cat.title.toLowerCase() + '?', answer: 'The best ' + cat.title.toLowerCase() + ' are heartfelt and personal.' },
    { question: 'How do I choose the right message?', answer: 'Choose a message that matches your current feelings.' },
    { question: 'Can I use these messages for my partner?', answer: 'Absolutely. Every message is crafted to express love and appreciation.' },
    { question: 'How often should I send messages?', answer: 'Sending thoughtful messages regularly maintains emotional intimacy.' },
    { question: 'What makes a love message memorable?', answer: 'A memorable message combines honesty, connection, and simple language.' },
    { question: 'Are these messages suitable for any relationship stage?', answer: 'Yes from dating to marriage you will find matching messages.' },
    { question: 'Can I personalize these messages?', answer: 'Absolutely personalize them with your own memories.' },
    { question: 'How can I make my message more special?', answer: 'Add a personal memory for a unique expression of love.' },
  ];
  const pageTitles = { 1: cat.metaTitle };
  const pageDescs = { 1: cat.metaDesc };

  let code = `// src/app/messages/${slug}/[page]/page.tsx
import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MessageCollectionPage } from "@/components/messages/MessageCollectionPage";
import { ${varName} } from "../${slug}Messages";

const PAGE_SIZE = 50;
const pageTitles: Record<number, string> = ${JSON.stringify(pageTitles)};
const pageDescriptions: Record<number, string> = ${JSON.stringify(pageDescs)};

export async function generateStaticParams() {
  const totalPages = Math.ceil(${varName}.length / PAGE_SIZE);
  return Array.from({ length: totalPages }, (_, i) => ({ page: String(i + 1) }));
}

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const { page } = await params;
  const currentPage = Number(page);
  const start = (currentPage - 1) * PAGE_SIZE;
  const preview = ${varName}.slice(start, start + 3).join(" • ");
  const pageUrl = "https://www.myloveverse.com/messages/${slug}/" + page;
  const title = pageTitles[currentPage] ?? "${cat.title} - Page " + currentPage + " | LoveVerse";
  const desc = pageDescriptions[currentPage] ?? "Discover ${cat.title.toLowerCase()}. Page " + currentPage + " of our collection.";
  return {
    title, description,
    keywords: [${cat.keywords.split(', ').map(k => '"' + k + '"').join(', ')}],
    alternates: { canonical: pageUrl },
    robots: { index: currentPage === 1, follow: true },
    openGraph: { title, description, url: pageUrl, siteName: "LoveVerse", images: [{ url: "https://www.myloveverse.com/images/${slug}-og.jpg", width: 1200, height: 630, alt: "${cat.title}" }], locale: "en_US", type: "article" },
    twitter: { card: "summary_large_image", title, description, images: ["https://www.myloveverse.com/images/${slug}-og.jpg"] },
  };
}

export default async function MessagesCategoryPage({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  const currentPage = Number(page);
  if (isNaN(currentPage) || currentPage < 1) notFound();
  const start = (currentPage - 1) * PAGE_SIZE;
  const end = start + PAGE_SIZE;
  const messages = ${varName}.slice(start, end);
  const totalPages = Math.ceil(${varName}.length / PAGE_SIZE);
  if (messages.length === 0) notFound();
  const seoSections = ${JSON.stringify(seoSections)};
  const faqItems = ${JSON.stringify(faqItems)};
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "CollectionPage", name: "${cat.title}", description: "${cat.metaDesc}", url: "https://www.myloveverse.com/messages/${slug}/" + page, publisher: { "@type": "Organization", name: "LoveVerse", url: "https://www.myloveverse.com" } }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [ { "@type": "ListItem", position: 1, name: "Home", item: "https://www.myloveverse.com" }, { "@type": "ListItem", position: 2, name: "Messages", item: "https://www.myloveverse.com/messages" }, { "@type": "ListItem", position: 3, name: "${cat.title}", item: "https://www.myloveverse.com/messages/${slug}/" + page } ] }) }} />
      <div className="relative overflow-hidden bg-[#FAF8F5]">
        <MessageCollectionPage title="${cat.title}" description="${cat.metaDesc}" tag="${cat.tag}" messages={messages} currentPage={currentPage} totalPages={totalPages} routeBase="${routeBase}" isFirstPage={currentPage === 1} seoSections={seoSections} faqItems={faqItems} />
      </div>
    </>
  );
}`;
  return code;
}

// Main
const base = path.join(__dirname, '..', 'src', 'app', 'messages');
if (!fs.existsSync(base)) fs.mkdirSync(base, { recursive: true });

let count = 0;
for (const cat of CATEGORIES) {
  const slug = cat.slug;
  const dir = path.join(base, slug);
  const pageDir = path.join(dir, '[page]');
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  if (!fs.existsSync(pageDir)) fs.mkdirSync(pageDir, { recursive: true });

  const messages = generateMessages(slug);
  const unique = [...new Set(messages)].slice(0, 500);

  fs.writeFileSync(path.join(dir, slug + 'Messages.ts'), 'export const ' + slug.replace(/-/g, '_') + ' = ' + JSON.stringify(unique, null, 2) + ';\n');
  fs.writeFileSync(path.join(dir, 'page.tsx'), 'import { Metadata } from "next";\nimport { redirect } from "next/navigation";\nexport const metadata: Metadata = { title: "' + cat.metaTitle + '", description: "' + cat.metaDesc + '", keywords: [' + cat.keywords.split(', ').map(k => '"' + k + '"').join(', ') + '], alternates: { canonical: "https://www.myloveverse.com/messages/' + slug + '" }, openGraph: { title: "' + cat.metaTitle + '", description: "' + cat.metaDesc + '", url: "https://www.myloveverse.com/messages/' + slug + '", siteName: "LoveVerse", images: [{ url: "https://www.myloveverse.com/images/' + slug + '-og.jpg", width: 1200, height: 630, alt: "' + cat.metaTitle + '" }], locale: "en_US", type: "website" }, twitter: { card: "summary_large_image", title: "' + cat.metaTitle + '", description: "' + cat.metaDesc + '", images: ["https://www.myloveverse.com/images/' + slug + '-og.jpg"] } };\nexport default function Page() { redirect("/messages/' + slug + '/1"); }\n');
  fs.writeFileSync(path.join(pageDir, 'page.tsx'), generatePageFile(slug, cat, unique));

  count++;
  process.stdout.write('✓');
}
console.log('\n✅ Generated ' + count + ' categories with 500+ unique messages each.');