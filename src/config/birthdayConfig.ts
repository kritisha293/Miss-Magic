export type FrameStyle =
  | "polaroid"
  | "vintage"
  | "enchanted-portrait"
  | "scrapbook";

export interface MemoryItem {
  id: string;
  title: string;
  date?: string;
  caption: string;
  imageSrc: string;
  frameStyle: FrameStyle;
  /**
   * Set to false once you replace imageSrc with your real photograph.
   */
  isPlaceholder?: boolean;
}

export interface ReelItem {
  id: string;
  title: string;
  caption: string;
  handle?: string;
  videoSrc: string;
  posterSrc?: string;
  initialLikes: number;
  /**
   * Set to false once you add your real .mp4 / .mov / .webm clip in public/videos/.
   */
  isPlaceholder?: boolean;
}

export type PersonalityIllustrationKey =
  | "little-boss"
  | "frozen-princess"
  | "master-of-expressions"
  | "quiet-enchantress"
  | "smile-spells"
  | "cute-stickers";

export interface PersonalityCard {
  id: string;
  title: string;
  subtitle: string;
  arcanaLabel: string;
  funStat: string;
  description: string;
  secretNote: string;
  illustration: PersonalityIllustrationKey;
  accentTone: "gold" | "icy" | "burgundy";
}

export interface WishLetter {
  id: string;
  sealInitials: string;
  heading: string;
  salutation: string;
  message: string;
  signOff: string;
}

export interface BirthdayConfig {
  recipientNickname: string;
  senderName: string;
  birthdayDate?: string;
  acceptanceLetter: {
    preHeadline: string;
    invitationLine: string;
    ctaLabel: string;
    hogwartsTerm: string;
    letterToLine?: string;
    letterSalutation: string;
    letterBody: string[];
    letterSignature: string;
    continueLabel: string;
  };
  corridor: {
    openingLine: string;
    welcomeLine: string;
    ctaLabel: string;
  };
  greatHall: {
    eyebrow: string;
    headline: string;
    subtext: string;
    wishPrompt: string;
  };
  hogwartsExpress: {
    sectionEyebrow: string;
    platformNumber: string;
    title: string;
    subtitle: string;
    whistleLabel: string;
  };
  memories: {
    sectionEyebrow: string;
    title: string;
    subtitle: string;
    items: MemoryItem[];
  };
  reels: {
    sectionEyebrow: string;
    title: string;
    subtitle: string;
    items: ReelItem[];
  };
  personalityBook: {
    sectionEyebrow: string;
    title: string;
    subtitle: string;
    cards: PersonalityCard[];
  };
  wizardingFriends: {
    sectionEyebrow: string;
    title: string;
    subtitle: string;
    targetName: string;
    characters: {
      id: "harry" | "ron" | "hermione" | "hagrid" | "dumbledore" | "dobby";
      name: string;
      role: string;
      greeting: string;
      accent: "gold" | "icy" | "burgundy";
    }[];
  };
  wishes: {
    sectionEyebrow: string;
    title: string;
    subtitle: string;
    letters: WishLetter[];
    insideJokesTitle: string;
    insideJokes: string[];
  };
  secretChest: {
    sectionEyebrow: string;
    teaserLine: string;
    unlockPrompt: string;
    revealedHeadline: string;
    revealedMessage: string[];
    signature: string;
  };
  finalGoodbye: {
    poeticLines: string[];
    birthdayLine: string;
    closingLine: string;
    replayLabel: string;
  };
  audio: {
    /**
     * When true, uses the built-in procedural Web Audio fantasy soundscape
     * (soft celesta ambience, chimes, parchment rustle, wand sparkle, owl hoot).
     * You may also provide custom audio file paths under /audio/... below.
     */
    useSynthesizedAudio: boolean;
    customPaths: {
      ambience?: string;
      chime?: string;
      pageTurn?: string;
      sparkle?: string;
      owl?: string;
    };
  };
}

/**
 * ============================================================================
 * MISS MAGIC — CENTRALIZED PERSONALIZATION CONFIG
 * ============================================================================
 * Edit this file to customize names, dates, photos, captions, wishes,
 * inside jokes, and audio paths without touching any component code.
 *
 * HOW TO ADD REAL PHOTOS:
 * 1. Drop your images into `public/images/memories/` (e.g., `photo-1.jpg`).
 * 2. Update `memories.items` below with the path `"/images/memories/photo-1.jpg"`,
 *    your real title, optional date, personal caption, and `isPlaceholder: false`.
 * ============================================================================
 */
export const birthdayConfig: BirthdayConfig = {
  recipientNickname: "Miss Magic",
  senderName: "Your Best Friend",
  birthdayDate: undefined, // e.g. "November 25" — optional

  acceptanceLetter: {
    preHeadline: "An Important Message Has Arrived...",
    invitationLine:
      "You are hereby invited to experience a rather extraordinary birthday celebration.",
    ctaLabel: "OPEN YOUR LETTER",
    hogwartsTerm: "🪄 A Special Letter from Hogwarts",
    letterToLine: "To: My Dearest Akkuuu, aka Miss Magic 💌",
    letterSalutation: "Dear Akkuuu,",
    letterBody: [
      "By order of Hogwarts School of Witchcraft and Wizardry, you are hereby informed that today is not an ordinary day. It's the birthday of one very special, slightly dumbo, sometimes rude but extremely cute human. YES, YOU. 😭💗",
      "I don't know how you manage to be so annoying and adorable at the same time. Kabhi kabhi mann karta hai aapko Hogwarts ke kisi cupboard mein band kar de, but then who will I laugh with, fight with, and share all my stupid talks with? 😂",
      "Honestly, I'm so lucky to have you. Life would be a little less funny without your nonsense, your drama, your cute little tantrums and all our memories. Even when I miss you a lot, I know that some friendships don't need daily meetings or endless conversations. They just stay special, no matter what.",
      "I wish this new year of your life brings you everything you've been wishing for. Lots of happiness, endless laughter, good health, success and all the little things that make your heart happy.",
      "And haan madam, thoda km rude ho jao na.. PLEASE JAANA❤️ (although I know that's asking for too much 😭).",
      "I hope you never stop being your crazy, beautiful self. Keep smiling, keep shining and please never forget how special you are to me.",
      "If I had one wish from the Golden Snitch, it would be to keep this friendship magical forever. No Voldemort, no evil spells, no misunderstandings — just us, our stupid jokes and a lifetime of memories. 🪄",
      "Happy Birthday, my Akkuuu! ❤️",
      "Now go enjoy your special day, Miss Magic. Hogwarts has officially declared today a holiday in your honour. And obviously, cake is compulsory. 🎂",
    ],
    letterSignature:
      "Lots and lots of love,\nYour favourite human (don't argue, it's me),\nThe Keeper of Your Secrets & Partner in All Things Stupid 💌\n\nP.S. You're stuck with me. No escape spell works on this friendship. 😂❤️",
    continueLabel: "STEP INTO THE CORRIDOR",
  },

  corridor: {
    openingLine: "Every great story begins with a little magic...",
    welcomeLine: "Welcome to your magical world, Miss Magic.",
    ctaLabel: "ENTER THE MAGICAL WORLD",
  },

  greatHall: {
    eyebrow: "Chapter I · The Great Hall",
    headline: "THE GREAT HALL WELCOMES ITS MOST SPECIAL GUEST",
    subtext: "HAPPY BIRTHDAY, MISS MAGIC!",
    wishPrompt: "Tap the enchanted cake to cast a birthday wish",
  },

  hogwartsExpress: {
    sectionEyebrow: "King's Cross Station · Midnight Departure",
    platformNumber: "9¾", // Change to "9¼" or any text if preferred
    title: "All Aboard The Hogwarts Express",
    subtitle:
      "Through the enchanted barrier at Platform 9¾, the scarlet steam engine carries us onward toward your favourite memories.",
    whistleLabel: "Sound The Express Whistle",
  },

  memories: {
    sectionEyebrow: "Chapter II · The Pensieve & Memory Archive",
    title: "Little Moments, Infinite Memories",
    subtitle:
      "Precious moments captured in time, floating inside enchanted Hogwarts frames. Click any memory to view it up close.",
    items: [
      {
        id: "memory-01",
        title: "Memory I",
        caption: "A cherished moment kept in the Hogwarts Archive.",
        imageSrc: "/images/memories/WhatsApp Image 2026-11-28 at 14.51.19.jpeg",
        frameStyle: "polaroid",
        isPlaceholder: false,
      },
      {
        id: "memory-02",
        title: "Memory II",
        caption: "A favourite frame glowing with quiet magic.",
        imageSrc: "/images/memories/WhatsApp Image 2026-11-28 at 14.51.20.jpeg",
        frameStyle: "vintage",
        isPlaceholder: false,
      },
      {
        id: "memory-03",
        title: "Memory III",
        caption: "Little moments that turn into forever memories.",
        imageSrc: "/images/memories/WhatsApp Image 2026-11-28 at 14.51.20 (1).jpeg",
        frameStyle: "enchanted-portrait",
        isPlaceholder: false,
      },
      {
        id: "memory-04",
        title: "Memory IV",
        caption: "Held close in gold, parchment, and starlight.",
        imageSrc: "/images/memories/WhatsApp Image 2026-11-28 at 14.51.21.jpeg",
        frameStyle: "scrapbook",
        isPlaceholder: false,
      },
      {
        id: "memory-05",
        title: "Memory V",
        caption: "One of those snapshots that always brings a smile.",
        imageSrc: "/images/memories/WhatsApp Image 2026-11-28 at 14.51.21 (1).jpeg",
        frameStyle: "polaroid",
        isPlaceholder: false,
      },
      {
        id: "memory-06",
        title: "Memory VI",
        caption: "A timeless frame from our story together.",
        imageSrc: "/images/memories/WhatsApp Image 2026-11-28 at 14.51.21 (2).jpeg",
        frameStyle: "enchanted-portrait",
        isPlaceholder: false,
      },
      {
        id: "memory-07",
        title: "Memory VII",
        caption: "Pure Miss Magic energy preserved forever.",
        imageSrc: "/images/memories/WhatsApp Image 2026-11-28 at 14.51.22.jpeg",
        frameStyle: "vintage",
        isPlaceholder: false,
      },
      {
        id: "memory-08",
        title: "Memory VIII",
        caption: "A warm chapter tucked inside the Pensieve.",
        imageSrc: "/images/memories/WhatsApp Image 2026-11-28 at 14.51.22 (1).jpeg",
        frameStyle: "scrapbook",
        isPlaceholder: false,
      },
      {
        id: "memory-09",
        title: "Memory IX",
        caption: "Captured under a sky full of quiet wonder.",
        imageSrc: "/images/memories/WhatsApp Image 2026-11-28 at 14.51.22 (2).jpeg",
        frameStyle: "polaroid",
        isPlaceholder: false,
      },
      {
        id: "memory-10",
        title: "Memory X",
        caption: "Another treasured memory worth celebrating.",
        imageSrc: "/images/memories/WhatsApp Image 2026-11-28 at 14.51.23.jpeg",
        frameStyle: "vintage",
        isPlaceholder: false,
      },
      {
        id: "memory-11",
        title: "Memory XI",
        caption: "Forever one of the brightest pages in this book.",
        imageSrc: "/images/memories/WhatsApp Image 2026-11-28 at 14.51.23 (1).jpeg",
        frameStyle: "enchanted-portrait",
        isPlaceholder: false,
      },
    ],
  },

  reels: {
    sectionEyebrow: "Chapter III · Moving Hogwarts Reels",
    title: "Magical Video Reels",
    subtitle:
      "Scroll through the video clips just like Reels — tap or double-tap any clip to send a heart ❤️",
    items: [
      {
        id: "reel-01",
        title: "Reel I · Miss Magic",
        caption: "One of our favourite little video moments ❤️",
        handle: "@miss_magic_reels",
        videoSrc: "/images/memories/WhatsApp Video 2026-11-28 at 15.43.22.mp4",
        initialLikes: 0,
        isPlaceholder: false,
      },
      {
        id: "reel-02",
        title: "Reel II · Miss Akkuuu",
        caption: "Pure vibes & memories — double-tap to send a heart!",
        handle: "@miss_magic_reels",
        videoSrc: "/images/memories/WhatsApp Video 2026-11-28 at 15.43.27.mp4",
        initialLikes: 0,
        isPlaceholder: false,
      },
      {
        id: "reel-03",
        title: "Reel III · Magical Moments",
        caption: "A sweet little clip kept forever ❤️",
        handle: "@miss_magic_reels",
        videoSrc: "/images/memories/WhatsApp Video 2026-11-28 at 15.55.33.mp4",
        initialLikes: 0,
        isPlaceholder: false,
      },
      {
        id: "reel-04",
        title: "Reel IV · Smiling Always",
        caption: "Tap the heart if this one made you smile!",
        handle: "@miss_magic_reels",
        videoSrc: "/images/memories/WhatsApp Video 2026-11-28 at 15.55.35.mp4",
        initialLikes: 0,
        isPlaceholder: false,
      },
      {
        id: "reel-05",
        title: "Reel V · Hogwarts Vibes",
        caption: "Another favourite reel for Miss Magic ✨",
        handle: "@miss_magic_reels",
        videoSrc: "/images/memories/WhatsApp Video 202-11-28 at 15.55.35.mp4",
        initialLikes: 0,
        isPlaceholder: false,
      },
      {
        id: "reel-06",
        title: "Reel VI · Forever Memories",
        caption: "Our little highlight reel — Happy Birthday! 🎂",
        handle: "@miss_magic_reels",
        videoSrc: "/images/memories/WhatsApp Video 2026-11-28 at 15.55.39.mp4",
        initialLikes: 0,
        isPlaceholder: false,
      },
    ],
  },

  personalityBook: {
    sectionEyebrow: "Chapter III · Her Little Magic Book",
    title: "The Miss Magic Personality Book",
    subtitle:
      "Flip the pages to see the 6 cute things that make you, YOU ✨",
    cards: [
      {
        id: "little-boss",
        title: "THE LITTLE BOSS",
        subtitle: "Cute, stubborn & slightly bossy",
        arcanaLabel: "Page 01",
        funStat: "Bossy Level: 10/10",
        description:
          "Once she decides something, that's final. Even when she acts strict, she's just too cute.",
        secretNote: "Rule #1: Miss Akkuuu is always the boss.",
        illustration: "little-boss",
        accentTone: "burgundy",
      },
      {
        id: "frozen-princess",
        title: "THE FROZEN PRINCESS",
        subtitle: "Loves Elsa, Anna & snowy magic",
        arcanaLabel: "Page 02",
        funStat: "Vibe: Elsa & Anna",
        description:
          "Soft-hearted like Anna, graceful like Elsa, and always ready for a little fairytale magic.",
        secretNote: "Official VIP of the Arendelle royal club.",
        illustration: "frozen-princess",
        accentTone: "icy",
      },
      {
        id: "master-of-expressions",
        title: "THE MASTER OF EXPRESSIONS",
        subtitle: "Tiny expressive eyes, big reactions",
        arcanaLabel: "Page 03",
        funStat: "Side-Eye Power: 100%",
        description:
          "Her tiny eyes say everything before she even speaks — one look and you already know her mood.",
        secretNote: "Mood changes in 0.5 seconds (still adorable).",
        illustration: "master-of-expressions",
        accentTone: "gold",
      },
      {
        id: "quiet-enchantress",
        title: "THE QUIET ENCHANTRESS",
        subtitle: "Calm, introverted & cozy",
        arcanaLabel: "Page 04",
        funStat: "Mode: Cozy & Quiet",
        description:
          "Loves peaceful corners, quiet moments, and only opens up fully to her favourite people.",
        secretNote: "Quiet outside, a whole magical world inside.",
        illustration: "quiet-enchantress",
        accentTone: "gold",
      },
      {
        id: "smile-spells",
        title: "THE SMILE THAT CASTS SPELLS",
        subtitle: "Gorgeous smile, instant happiness",
        arcanaLabel: "Page 05",
        funStat: "Smile Sparkle: ∞",
        description:
          "One genuine smile from her is enough to fix the worst day in seconds.",
        secretNote: "No wand needed — her smile does all the magic.",
        illustration: "smile-spells",
        accentTone: "gold",
      },
      {
        id: "cute-stickers",
        title: "THE QUEEN OF CUTE STICKERS",
        subtitle: "Loves cute little things",
        arcanaLabel: "Page 06",
        funStat: "Cuteness Radar: Max",
        description:
          "Gets genuinely happy over tiny adorable stickers, cute details, and sweet little surprises.",
        secretNote: "Cute stickers > everything else in Gringotts.",
        illustration: "cute-stickers",
        accentTone: "icy",
      },
    ],
  },

  wizardingFriends: {
    sectionEyebrow: "Chapter IV · Special Guests From Hogwarts",
    title: "Familiar Magic At Your Side",
    subtitle:
      "Harry, Ron, Hermione, Hagrid, Dumbledore, and Dobby showed up to wish Miss Beautiful! Tap anyone to hear them speak.",
    targetName: "Miss Beautiful",
    characters: [
      {
        id: "harry",
        name: "Harry Potter",
        role: "The Boy Who Lived",
        greeting:
          "Forget catching the Golden Snitch — your gorgeous smile is the real magic around here! Happy Birthday, Miss Beautiful!",
        accent: "burgundy",
      },
      {
        id: "ron",
        name: "Ron Weasley",
        role: "King of Wizard Chess",
        greeting:
          "Bloody hell, even my mum's homemade treats aren't as sweet as you — when you're not being bossy! Happy Birthday, Miss Beautiful!",
        accent: "burgundy",
      },
      {
        id: "hermione",
        name: "Hermione Granger",
        role: "Brightest Witch of Her Age",
        greeting:
          "It's Levi-o-sa, not Levi-o-saar — and honestly, Miss Beautiful, your cute little eye-rolls are funnier than Ron's spells. Happy Birthday!",
        accent: "gold",
      },
      {
        id: "hagrid",
        name: "Rubeus Hagrid",
        role: "Keeper of Keys & Grounds",
        greeting:
          "Yer a real sweetheart, Miss Beautiful! Even Fang behaves when you give that cute little bossy look. Happee Birthdae!",
        accent: "gold",
      },
      {
        id: "dumbledore",
        name: "Albus Dumbledore",
        role: "Headmaster of Hogwarts",
        greeting:
          "100 points to Miss Beautiful just for having the prettiest smile at Hogwarts — and another 50 for being adorably stubborn!",
        accent: "icy",
      },
      {
        id: "dobby",
        name: "Dobby",
        role: "A Free & Loyal Elf",
        greeting:
          "Dobby thinks Miss Beautiful is the cutest human ever! Even cuter than Dobby's favourite birthday sock! Happy Birthday!",
        accent: "icy",
      },
    ],
  },

  wishes: {
    sectionEyebrow: "Chapter V · Owl Post & Parchments",
    title: "Wishes From The Wizarding World",
    subtitle:
      "Sealed letters written by starlight and carried across the night sky, each holding a wish for the year ahead.",
    letters: [
      {
        id: "wish-1",
        sealInitials: "MM",
        heading: "Of Ordinary Days Turned Golden",
        salutation: "Dear Miss Magic,",
        message:
          "May your life always be filled with the kind of magic that makes ordinary days extraordinary.",
        signOff: "With warmth & starlight",
      },
      {
        id: "wish-2",
        sealInitials: "★",
        heading: "Of Quiet Wonder",
        salutation: "To the Girl Who Sees Magic,",
        message:
          "May you always find your own kind of magic, even on the most ordinary days.",
        signOff: "Always cheering for you",
      },
      {
        id: "wish-3",
        sealInitials: "✦",
        heading: "Of Your Unmistakable Smile",
        salutation: "For Every Tomorrow,",
        message:
          "May your smile never lose its sparkle, and may life always give you reasons to smile.",
        signOff: "Keep shining effortlessly",
      },
      {
        id: "wish-4",
        sealInitials: "❄",
        heading: "Of Adventures & True Self",
        salutation: "My Dearest Friend,",
        message:
          "May you collect beautiful memories, discover wonderful places and never stop being your wonderfully weird self.",
        signOff: "Forever grateful for you",
      },
    ],
    insideJokesTitle: "Potter's Little Notes · For Miss Magic",
    insideJokes: [
      "A little moody, cute and stubborn, and somehow always right.",
      "Loves Hogwarts, cute stickers, and anything magical.",
      "One look from your tiny expressive eyes says everything without a single word.",
    ],
  },

  secretChest: {
    sectionEyebrow: "Chapter VI · The Vault of Hearts",
    teaserLine: "There's One Last Secret Waiting For You...",
    unlockPrompt: "Click the enchanted chest to awaken the runes and unlock it",
    revealedHeadline: "A Secret Kept Just For You",
    revealedMessage: [
      "Of all the magical things in this world, your friendship is one of my favourites.",
      "Never stop being the adorable, stubborn, expressive, beautiful little Miss Akkuuu that you are.",
      "Happy Birthday! ❤️",
    ],
    signature: "Always in your corner, through every chapter.",
  },

  finalGoodbye: {
    poeticLines: [
      "Life is just happier, funnier, and way more special with you in it.",
      "Thank you for being my favourite human, Akkuuu.",
    ],
    birthdayLine: "Happy Birthday, Miss Magic! ❤️",
    closingLine:
      "Now go eat lots of cake — and remember, you're stuck with me forever.",
    replayLabel: "REPLAY OUR MAGIC",
  },

  audio: {
    useSynthesizedAudio: true,
    customPaths: {
      ambience: "/audio/Harry_Potter_-_Theme_Song_(mp3.pm).mp3",
      // chime: "/audio/magical-chime.mp3",
      // pageTurn: "/audio/page-turn.mp3",
      // sparkle: "/audio/wand-sparkle.mp3",
      // owl: "/audio/owl-hoot.mp3",
    },
  },
};
