export type AppScreen = "input" | "processing" | "results";

export interface HistoryItem {
  id: string;
  title: string;
  status: "completed" | "processing" | "failed";
  duration: string;
  date: string;
  gradient: string;
}

export interface ShortCard {
  id: string;
  title: string;
  duration: string;
  viralScore: number;
  viewEstimate: string;
  thumbnail: string;
  gradient: string;
  hashtags: string[];
  description: string;
  titleOptions: string[];
  captionPreview: string;
}

export interface VariationOption {
  id: string;
  label: string;
  description: string;
}

export const HISTORY_ITEMS: HistoryItem[] = [
  {
    id: "h1",
    title: "React Tutorial Compilation",
    status: "completed",
    duration: "0:45",
    date: "2 hours ago",
    gradient: "linear-gradient(135deg, #1a1f3a 0%, #2d1b5e 100%)",
  },
  {
    id: "h2",
    title: "Morning Routine Hacks",
    status: "completed",
    duration: "0:30",
    date: "Yesterday",
    gradient: "linear-gradient(135deg, #1a2a1a 0%, #1a3d1a 100%)",
  },
  {
    id: "h3",
    title: "Gaming Highlights Reel",
    status: "completed",
    duration: "1:00",
    date: "2 days ago",
    gradient: "linear-gradient(135deg, #0f1a2e 0%, #1a1040 100%)",
  },
  {
    id: "h4",
    title: "Business Tips Daily",
    status: "processing",
    duration: "0:15",
    date: "3 days ago",
    gradient: "linear-gradient(135deg, #2a1a0a 0%, #3d2a0a 100%)",
  },
  {
    id: "h5",
    title: "Travel Montage 2024",
    status: "completed",
    duration: "0:60",
    date: "1 week ago",
    gradient: "linear-gradient(135deg, #0a1a2a 0%, #0a2535 100%)",
  },
];

export const RESULT_SHORTS: ShortCard[] = [
  {
    id: "s1",
    title: "Short 1: Peak Productivity Hack",
    duration: "0:30",
    viralScore: 94,
    viewEstimate: "~3.2M",
    thumbnail: "/assets/generated/thumb-productivity.dim_400x700.jpg",
    gradient: "linear-gradient(160deg, #1a1040 0%, #2d1b5e 50%, #1a1040 100%)",
    hashtags: [
      "#productivity",
      "#shorts",
      "#viral",
      "#lifehack",
      "#motivation",
      "#success",
    ],
    description:
      "Discover the one productivity hack that top performers use every morning. This simple 5-minute routine can transform your entire workday and help you achieve 3x more.",
    titleOptions: [
      "The #1 Productivity Secret Nobody Talks About",
      "Do THIS Every Morning to 10x Your Output",
      "How I Went from Lazy to Productive in 7 Days",
    ],
    captionPreview:
      "Stop wasting your mornings! ⚡\n\nThis ONE hack will change everything...\n\n#productivity #shorts #viral",
  },
  {
    id: "s2",
    title: "Short 2: Gaming Epic Moments",
    duration: "1:00",
    viralScore: 91,
    viewEstimate: "~1.8M",
    thumbnail: "/assets/generated/thumb-gaming.dim_400x700.jpg",
    gradient: "linear-gradient(160deg, #0a1225 0%, #1a0a35 50%, #0f1a2e 100%)",
    hashtags: [
      "#gaming",
      "#shorts",
      "#highlights",
      "#clutch",
      "#fps",
      "#gamer",
    ],
    description:
      "Insane gaming moments compilation featuring the most epic clutch plays of the month. Reaction moments, pro moves, and unforgettable in-game highlights.",
    titleOptions: [
      "Top 5 Most Insane Gaming Moments This Week",
      "When Players Become Legends 🎮",
      "Impossible Plays That Actually Happened",
    ],
    captionPreview:
      "This play is INSANE 🎮💥\n\nWait for the ending...\n\n#gaming #clutch #shorts",
  },
  {
    id: "s3",
    title: "Short 3: Morning Routine Reset",
    duration: "0:15",
    viralScore: 88,
    viewEstimate: "~2.1M",
    thumbnail: "/assets/generated/thumb-morning.dim_400x700.jpg",
    gradient: "linear-gradient(160deg, #1a0a0a 0%, #2e1010 50%, #1a0a0a 100%)",
    hashtags: [
      "#morningroutine",
      "#motivation",
      "#wellness",
      "#mindset",
      "#shorts",
      "#selfcare",
    ],
    description:
      "Transform your mornings with this powerful 15-second insight. Start your day with intention and watch how every area of your life improves dramatically.",
    titleOptions: [
      "Your Morning Routine is Ruining Your Life",
      "Wake Up at 5AM and Watch What Happens",
      "The Perfect Morning Routine for Success",
    ],
    captionPreview:
      "Your morning decides your day 🌅\n\nTry this tomorrow!\n\n#motivation #morningroutine",
  },
  {
    id: "s4",
    title: "Short 4: Hidden Travel Gems",
    duration: "0:30",
    viralScore: 96,
    viewEstimate: "~4.7M",
    thumbnail: "/assets/generated/thumb-travel.dim_400x700.jpg",
    gradient: "linear-gradient(160deg, #0a1520 0%, #0a2535 50%, #0a1520 100%)",
    hashtags: [
      "#travel",
      "#shorts",
      "#explore",
      "#hidden",
      "#wanderlust",
      "#adventure",
    ],
    description:
      "These hidden travel destinations will blow your mind. Off-the-beaten-path locations that tourists never find — and locals want to keep secret forever.",
    titleOptions: [
      "Places Too Beautiful to Be Real 🌍",
      "Secret Travel Spots No One Tells You About",
      "I Found Paradise and It's Not Bali",
    ],
    captionPreview:
      "Nobody knows about this place 🌊✈️\n\nSave this for later!\n\n#travel #hidden #wanderlust",
  },
];

export const CAPTION_VARIATIONS = [
  {
    id: "cv1",
    label: "Bold & Direct",
    description: "Short punchy captions with impact",
  },
  { id: "cv2", label: "Story Hook", description: "Narrative-driven opening" },
  {
    id: "cv3",
    label: "Question Lead",
    description: "Starts with engaging question",
  },
  { id: "cv4", label: "Minimal", description: "Clean text, no emojis" },
];

export const HOOK_VARIATIONS = [
  {
    id: "hv1",
    label: "Shock Value",
    description: "Provocative opening statement",
  },
  {
    id: "hv2",
    label: "Curiosity Gap",
    description: "Leaves viewer wanting more",
  },
  { id: "hv3", label: "Direct Value", description: "Clear benefit upfront" },
  {
    id: "hv4",
    label: "Relatability",
    description: "Personal experience angle",
  },
];

export const VOICEOVER_VARIATIONS = [
  {
    id: "vv1",
    label: "Energetic",
    description: "High energy, fast-paced narration",
  },
  {
    id: "vv2",
    label: "Calm & Clear",
    description: "Measured, authoritative tone",
  },
  { id: "vv3", label: "Whisper Mode", description: "ASMR-style soft delivery" },
  { id: "vv4", label: "No Voiceover", description: "Text and music only" },
];

export const EDITING_VARIATIONS = [
  { id: "ev1", label: "Fast Cuts", description: "High-tempo dynamic editing" },
  {
    id: "ev2",
    label: "Smooth Flow",
    description: "Clean transitions, steady pace",
  },
  { id: "ev3", label: "Cinematic", description: "Slow motion + dramatic cuts" },
  {
    id: "ev4",
    label: "Trending Style",
    description: "Current viral edit patterns",
  },
];

export const PROCESSING_STEPS = [
  "Analyzing video",
  "Detecting highlights",
  "Extracting clips",
  "Adding captions",
  "Generating voiceover",
  "Finalizing",
];

export const CONTENT_STYLES = [
  { id: "motivational", label: "Motivational", emoji: "⚡" },
  { id: "funny", label: "Funny", emoji: "😂" },
  { id: "educational", label: "Educational", emoji: "📚" },
  { id: "gaming", label: "Gaming", emoji: "🎮" },
  { id: "travel", label: "Travel", emoji: "✈️" },
  { id: "business", label: "Business", emoji: "💼" },
];

export const FONTS = [
  "Montserrat Bold",
  "Inter Regular",
  "Bebas Neue",
  "Oswald",
  "Roboto Condensed",
];

export const CAPTION_COLORS = [
  { id: "white", label: "White", value: "#FFFFFF" },
  { id: "yellow", label: "Yellow", value: "#FFE566" },
  { id: "red", label: "Red", value: "#FF4B4B" },
  { id: "blue", label: "Blue", value: "#4B9EFF" },
  { id: "green", label: "Green", value: "#41D17C" },
  { id: "purple", label: "Purple", value: "#9B7EFF" },
];
