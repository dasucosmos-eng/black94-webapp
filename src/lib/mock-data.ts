export interface User {
  id: string;
  username: string;
  displayName: string;
  bio: string;
  profileImage: string;
  badge: string;
  isVerified: boolean;
  role: string;
  subscription: string;
  followers: number;
  following: number;
  posts: number;
  coverImage: string;
}

export interface Post {
  id: string;
  userId: string;
  user: User;
  caption: string;
  image?: string;
  timestamp: string;
  likes: number;
  comments: number;
  reposts: number;
  bookmarks: number;
  isLiked: boolean;
  isReposted: boolean;
  isBookmarked: boolean;
  isPromoted?: boolean;
  views?: number;
}

export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  text: string;
  timestamp: string;
  isRead: boolean;
}

export interface Chat {
  id: string;
  participants: User[];
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  isOnline: boolean;
  messages: Message[];
}

export interface Notification {
  id: string;
  type: 'like' | 'follow' | 'mention' | 'repost' | 'comment';
  actor: User;
  postId?: string;
  postCaption?: string;
  timestamp: string;
  isRead: boolean;
  text: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  soldCount: number;
  category: string;
  description: string;
  seller: User;
}

export interface Story {
  id: string;
  user: User;
  image: string;
  timestamp: string;
  isViewed: boolean;
  isMine?: boolean;
}

export interface TrendingTopic {
  id: string;
  category: string;
  name: string;
  posts: number;
}

const AVATAR_COLORS = ['#1d9bf0', '#f91880', '#7856ff', '#ff7a00', '#00ba7c', '#ffd400', '#f4212e'];

function getAvatarColor(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

export function getInitials(name: string): string {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
}

export const currentUser: User = {
  id: 'u1',
  username: 'alex_morgan',
  displayName: 'Alex Morgan',
  bio: 'Building the future with code & caffeine ☕ | AI enthusiast | Tech founder',
  profileImage: '',
  badge: '🔥 Founder',
  isVerified: true,
  role: 'user',
  subscription: 'premium',
  followers: 12800,
  following: 890,
  posts: 1240,
  coverImage: '',
};

export const users: User[] = [
  currentUser,
  {
    id: 'u2',
    username: 'sarah_designs',
    displayName: 'Sarah Chen',
    bio: 'UI/UX Designer @ Google | Speaker | Dog mom 🐕',
    profileImage: '',
    badge: '⭐ Creator',
    isVerified: true,
    role: 'user',
    subscription: 'premium',
    followers: 45200,
    following: 320,
    posts: 890,
    coverImage: '',
  },
  {
    id: 'u3',
    username: 'techmarcus',
    displayName: 'Marcus Johnson',
    bio: 'Software Engineer | Open source contributor | JavaScript lover',
    profileImage: '',
    badge: '💻 Developer',
    isVerified: false,
    role: 'user',
    subscription: 'free',
    followers: 5600,
    following: 420,
    posts: 340,
    coverImage: '',
  },
  {
    id: 'u4',
    username: 'emma_music',
    displayName: 'Emma Wilson',
    bio: 'Singer-Songwriter 🎵 | New album out now | Tours 2025',
    profileImage: '',
    badge: '🎵 Artist',
    isVerified: true,
    role: 'user',
    subscription: 'premium',
    followers: 234000,
    following: 156,
    posts: 2100,
    coverImage: '',
  },
  {
    id: 'u5',
    username: 'david_fit',
    displayName: 'David Park',
    bio: 'Certified Personal Trainer | Nutrition tips | Transform your body',
    profileImage: '',
    badge: '💪 Coach',
    isVerified: false,
    role: 'user',
    subscription: 'free',
    followers: 89000,
    following: 670,
    posts: 1560,
    coverImage: '',
  },
  {
    id: 'u6',
    username: 'lisa_ai',
    displayName: 'Lisa Zhang',
    bio: 'AI Research Scientist @ DeepMind | PhD Stanford | ML papers',
    profileImage: '',
    badge: '🤖 AI Expert',
    isVerified: true,
    role: 'user',
    subscription: 'premium',
    followers: 67800,
    following: 234,
    posts: 450,
    coverImage: '',
  },
  {
    id: 'u7',
    username: 'james_crypto',
    displayName: 'James Rodriguez',
    bio: 'Crypto analyst | DeFi builder | Web3 enthusiast',
    profileImage: '',
    badge: '💎 Premium',
    isVerified: false,
    role: 'user',
    subscription: 'premium',
    followers: 34500,
    following: 890,
    posts: 780,
    coverImage: '',
  },
  {
    id: 'u8',
    username: 'nina_travel',
    displayName: 'Nina Patel',
    bio: 'Travel blogger | 47 countries and counting 🌍 | Photography',
    profileImage: '',
    badge: '✈️ Explorer',
    isVerified: true,
    role: 'user',
    subscription: 'premium',
    followers: 156000,
    following: 445,
    posts: 3200,
    coverImage: '',
  },
];

export const posts: Post[] = [
  {
    id: 'p1',
    userId: 'u1',
    user: currentUser,
    caption: 'Just shipped a major update to Black94! 🚀 The new AI-powered feed is incredible. What do you think about the future of social media + AI?',
    timestamp: '2m',
    likes: 342,
    comments: 45,
    reposts: 28,
    bookmarks: 67,
    isLiked: false,
    isReposted: false,
    isBookmarked: false,
    views: 12400,
  },
  {
    id: 'p2',
    userId: 'u2',
    user: users[1],
    caption: 'New design principles I follow in 2025:\n\n1. Less is more\n2. Accessibility first\n3. Dark mode is not optional\n4. Micro-interactions matter\n5. Consistency > creativity\n\nWhat would you add? 🎨',
    timestamp: '15m',
    likes: 1243,
    comments: 89,
    reposts: 234,
    bookmarks: 456,
    isLiked: true,
    isReposted: false,
    isBookmarked: true,
    views: 45600,
  },
  {
    id: 'p3',
    userId: 'u6',
    user: users[5],
    caption: 'Our new paper on multi-modal reasoning just got accepted at NeurIPS 2025! 🎉 Proud of the team. The key insight: combining vision and language models creates emergent capabilities that neither has alone.',
    timestamp: '1h',
    likes: 2890,
    comments: 156,
    reposts: 567,
    bookmarks: 890,
    isLiked: false,
    isReposted: true,
    isBookmarked: false,
    views: 89000,
  },
  {
    id: 'p4',
    userId: 'u4',
    user: users[3],
    caption: 'Surprise! 🔥 New single "Midnight Drive" drops this Friday. Pre-save link in bio. This one is special — wrote it at 3am after a breakup. Can\'t wait to share it with you all 🎵💜',
    timestamp: '2h',
    likes: 45600,
    comments: 2340,
    reposts: 5600,
    bookmarks: 8900,
    isLiked: false,
    isReposted: false,
    isBookmarked: false,
    views: 1200000,
  },
  {
    id: 'p5',
    userId: 'u5',
    user: users[4],
    caption: '5 exercises you\'re probably doing wrong:\n\n1. Deadlifts - rounding your back\n2. Squats - knees caving in\n3. Bench press - flaring elbows too much\n4. Rows - using momentum\n5. Planks - sagging hips\n\nFix these and watch your gains explode 💥',
    timestamp: '3h',
    likes: 6780,
    comments: 345,
    reposts: 890,
    bookmarks: 2340,
    isLiked: true,
    isReposted: false,
    isBookmarked: true,
    views: 234000,
  },
  {
    id: 'p6',
    userId: 'u3',
    user: users[2],
    caption: 'Hot take: TypeScript is not just "JavaScript with types." It\'s a completely different programming experience that forces you to think about your data structures upfront. Changed my career.',
    timestamp: '4h',
    likes: 890,
    comments: 123,
    reposts: 45,
    bookmarks: 234,
    isLiked: false,
    isReposted: false,
    isBookmarked: false,
    views: 34000,
  },
  {
    id: 'p7',
    userId: 'u7',
    user: users[6],
    caption: 'BTC just crossed $150K. Remember when everyone said it was a bubble at $10K? 😏\n\nThe bull run is just getting started. Here\'s my price prediction for 2025...',
    timestamp: '5h',
    likes: 2340,
    comments: 567,
    reposts: 234,
    bookmarks: 456,
    isLiked: false,
    isReposted: false,
    isBookmarked: false,
    views: 178000,
  },
  {
    id: 'p8',
    userId: 'u8',
    user: users[7],
    caption: 'Santorini at sunset is absolutely magical 🌅 But the hidden gem? The village of Pyrgos — no crowds, authentic food, and the best wine on the island.\n\nSave this for your next Greece trip! 🇬🇷',
    timestamp: '6h',
    likes: 12300,
    comments: 456,
    reposts: 1890,
    bookmarks: 5670,
    isLiked: false,
    isReposted: false,
    isBookmarked: true,
    views: 456000,
  },
  {
    id: 'p9',
    userId: 'u1',
    user: currentUser,
    caption: 'Unpopular opinion: The best programming language is the one that ships the product.\n\nStop arguing about Rust vs Go vs Python. Start building. 🛠️',
    timestamp: '8h',
    likes: 4567,
    comments: 890,
    reposts: 1234,
    bookmarks: 345,
    isLiked: false,
    isReposted: false,
    isBookmarked: false,
    views: 234000,
  },
  {
    id: 'p10',
    userId: 'u2',
    user: users[1],
    caption: 'Redesigned my portfolio this weekend. Went from "professional" to "personality." Here\'s why showing your authentic self works better than fitting in. Thread 🧵',
    timestamp: '10h',
    likes: 3456,
    comments: 234,
    reposts: 678,
    bookmarks: 890,
    isLiked: false,
    isReposted: false,
    isBookmarked: false,
    views: 167000,
  },
  {
    id: 'p11',
    userId: 'u6',
    user: users[5],
    caption: 'GPT-5 is wild. Just watched it write a full-stack app from a napkin sketch. Not perfect, but the trajectory is insane. We\'re 2-3 years from AI junior devs being genuinely useful.',
    timestamp: '12h',
    likes: 5678,
    comments: 789,
    reposts: 2345,
    bookmarks: 1234,
    isLiked: false,
    isReposted: false,
    isBookmarked: false,
    views: 567000,
  },
  {
    id: 'p12',
    userId: 'u4',
    user: users[3],
    caption: 'Behind the scenes of the "Midnight Drive" music video 🎬✨\n\nShot in one take at 4am on Mulholland Drive. The team killed it.',
    timestamp: '14h',
    likes: 23400,
    comments: 1234,
    reposts: 3456,
    bookmarks: 6789,
    isLiked: false,
    isReposted: false,
    isBookmarked: false,
    views: 890000,
  },
  {
    id: 'ad1',
    userId: 'ad',
    user: {
      id: 'ad1',
      username: 'black94_official',
      displayName: 'Black94',
      bio: 'The future of social media',
      profileImage: '',
      badge: '',
      isVerified: true,
      role: 'business',
      subscription: 'premium',
      followers: 1000000,
      following: 0,
      posts: 500,
      coverImage: '',
    },
    caption: 'Ready to grow your audience? Black94 Premium gives you analytics, scheduling, and AI-powered content suggestions. Try 30 days free →',
    timestamp: 'Promoted',
    likes: 0,
    comments: 0,
    reposts: 0,
    bookmarks: 0,
    isLiked: false,
    isReposted: false,
    isBookmarked: false,
    isPromoted: true,
    views: 5000000,
  },
];

export const chats: Chat[] = [
  {
    id: 'c1',
    participants: [currentUser, users[1]],
    lastMessage: 'Love the new designs! Let me review tonight',
    lastMessageTime: '2m',
    unreadCount: 2,
    isOnline: true,
    messages: [
      { id: 'm1', chatId: 'c1', senderId: 'u2', text: 'Hey Alex! I just finished the new mockups', timestamp: '10:30 AM', isRead: true },
      { id: 'm2', chatId: 'c1', senderId: 'u1', text: 'Awesome! Can you share the Figma link?', timestamp: '10:32 AM', isRead: true },
      { id: 'm3', chatId: 'c1', senderId: 'u2', text: 'Sure, I\'ll send it over in a bit', timestamp: '10:35 AM', isRead: true },
      { id: 'm4', chatId: 'c1', senderId: 'u2', text: 'Here\'s the link! Let me know what you think 🎨', timestamp: '11:00 AM', isRead: false },
      { id: 'm5', chatId: 'c1', senderId: 'u2', text: 'Love the new designs! Let me review tonight', timestamp: '11:05 AM', isRead: false },
    ],
  },
  {
    id: 'c2',
    participants: [currentUser, users[5]],
    lastMessage: 'The paper submission deadline is Friday',
    lastMessageTime: '1h',
    unreadCount: 0,
    isOnline: false,
    messages: [
      { id: 'm6', chatId: 'c2', senderId: 'u6', text: 'Did you see the latest research on transformer architectures?', timestamp: '9:00 AM', isRead: true },
      { id: 'm7', chatId: 'c2', senderId: 'u1', text: 'Yes! The attention mechanism improvements are fascinating', timestamp: '9:15 AM', isRead: true },
      { id: 'm8', chatId: 'c2', senderId: 'u6', text: 'The paper submission deadline is Friday', timestamp: '10:00 AM', isRead: true },
    ],
  },
  {
    id: 'c3',
    participants: [currentUser, users[2]],
    lastMessage: 'Can you review my PR when you get a chance?',
    lastMessageTime: '3h',
    unreadCount: 1,
    isOnline: true,
    messages: [
      { id: 'm9', chatId: 'c3', senderId: 'u3', text: 'Hey, I pushed a new feature to the repo', timestamp: '8:00 AM', isRead: true },
      { id: 'm10', chatId: 'c3', senderId: 'u3', text: 'Can you review my PR when you get a chance?', timestamp: '8:05 AM', isRead: false },
    ],
  },
  {
    id: 'c4',
    participants: [currentUser, users[3]],
    lastMessage: 'Thanks for the collab offer! Let\'s talk 🎵',
    lastMessageTime: '5h',
    unreadCount: 0,
    isOnline: false,
    messages: [
      { id: 'm11', chatId: 'c4', senderId: 'u1', text: 'Hey Emma! I love your music. Would you be open to a collab?', timestamp: 'Yesterday', isRead: true },
      { id: 'm12', chatId: 'c4', senderId: 'u4', text: 'Thanks for the collab offer! Let\'s talk 🎵', timestamp: 'Yesterday', isRead: true },
    ],
  },
  {
    id: 'c5',
    participants: [currentUser, users[7]],
    lastMessage: 'Greece was incredible! Photos coming soon',
    lastMessageTime: '1d',
    unreadCount: 0,
    isOnline: false,
    messages: [
      { id: 'm13', chatId: 'c5', senderId: 'u8', text: 'Just got back from Santorini!', timestamp: '2 days ago', isRead: true },
      { id: 'm14', chatId: 'c5', senderId: 'u1', text: 'How was it? I\'ve always wanted to go!', timestamp: '2 days ago', isRead: true },
      { id: 'm15', chatId: 'c5', senderId: 'u8', text: 'Greece was incredible! Photos coming soon', timestamp: '1 day ago', isRead: true },
    ],
  },
];

export const notifications: Notification[] = [
  {
    id: 'n1',
    type: 'like',
    actor: users[1],
    postId: 'p1',
    postCaption: 'Just shipped a major update to Black94! 🚀',
    timestamp: '2m',
    isRead: false,
    text: 'liked your post',
  },
  {
    id: 'n2',
    type: 'follow',
    actor: users[4],
    timestamp: '15m',
    isRead: false,
    text: 'started following you',
  },
  {
    id: 'n3',
    type: 'mention',
    actor: users[5],
    postId: 'p3',
    postCaption: 'Our new paper on multi-modal reasoning...',
    timestamp: '1h',
    isRead: false,
    text: 'mentioned you in a post',
  },
  {
    id: 'n4',
    type: 'repost',
    actor: users[2],
    postId: 'p9',
    postCaption: 'Unpopular opinion: The best programming language...',
    timestamp: '2h',
    isRead: true,
    text: 'reposted your post',
  },
  {
    id: 'n5',
    type: 'comment',
    actor: users[3],
    postId: 'p1',
    postCaption: 'Just shipped a major update to Black94! 🚀',
    timestamp: '3h',
    isRead: true,
    text: 'commented: "This looks amazing! Can\'t wait to try it out 🎉"',
  },
  {
    id: 'n6',
    type: 'like',
    actor: users[6],
    postId: 'p9',
    postCaption: 'Unpopular opinion: The best programming language...',
    timestamp: '4h',
    isRead: true,
    text: 'liked your post',
  },
  {
    id: 'n7',
    type: 'follow',
    actor: users[7],
    timestamp: '5h',
    isRead: true,
    text: 'started following you',
  },
  {
    id: 'n8',
    type: 'mention',
    actor: users[1],
    postId: 'p10',
    postCaption: 'Redesigned my portfolio this weekend...',
    timestamp: '6h',
    isRead: true,
    text: 'mentioned you: "Inspired by @alex_morgan\'s approach"',
  },
];

export const products: Product[] = [
  {
    id: 'prod1',
    name: 'Premium Design Toolkit',
    price: 49.99,
    originalPrice: 79.99,
    image: '',
    rating: 4.8,
    soldCount: 2340,
    category: 'Design',
    description: 'Complete UI/UX design toolkit with 500+ components',
    seller: users[1],
  },
  {
    id: 'prod2',
    name: 'AI Prompt Masterclass',
    price: 29.99,
    image: '',
    rating: 4.9,
    soldCount: 5670,
    category: 'Education',
    description: 'Learn to write effective prompts for any AI model',
    seller: users[5],
  },
  {
    id: 'prod3',
    name: 'Midnight Drive - Album',
    price: 9.99,
    image: '',
    rating: 4.7,
    soldCount: 89000,
    category: 'Music',
    description: 'The latest album from Emma Wilson',
    seller: users[3],
  },
  {
    id: 'prod4',
    name: '30-Day Fitness Challenge',
    price: 19.99,
    originalPrice: 39.99,
    image: '',
    rating: 4.6,
    soldCount: 12300,
    category: 'Health',
    description: 'Transform your body in 30 days with guided workouts',
    seller: users[4],
  },
  {
    id: 'prod5',
    name: 'Full-Stack Dev Bundle',
    price: 99.99,
    originalPrice: 249.99,
    image: '',
    rating: 4.9,
    soldCount: 890,
    category: 'Technology',
    description: 'Learn React, Node.js, and everything in between',
    seller: users[2],
  },
  {
    id: 'prod6',
    name: 'Crypto Trading Guide',
    price: 14.99,
    image: '',
    rating: 4.3,
    soldCount: 3450,
    category: 'Finance',
    description: 'Comprehensive guide to cryptocurrency trading strategies',
    seller: users[6],
  },
];

export const trendingTopics: TrendingTopic[] = [
  { id: 't1', category: 'Technology', name: '#AIRevolution', posts: 125000 },
  { id: 't2', category: 'Technology', name: '#TypeScript', posts: 89000 },
  { id: 't3', category: 'Music', name: '#MidnightDrive', posts: 234000 },
  { id: 't4', category: 'Sports', name: '#NBAFinals', posts: 456000 },
  { id: 't5', category: 'Entertainment', name: '#MovieNight', posts: 67000 },
  { id: 't6', category: 'News', name: '#TechLayoffs', posts: 156000 },
  { id: 't7', category: 'Technology', name: '#Web3', posts: 34000 },
  { id: 't8', category: 'Music', name: '#NewMusicFriday', posts: 89000 },
];

export const stories: Story[] = [
  { id: 's1', user: currentUser, image: '', timestamp: '2h', isViewed: false, isMine: true },
  { id: 's2', user: users[1], image: '', timestamp: '3h', isViewed: false },
  { id: 's3', user: users[3], image: '', timestamp: '4h', isViewed: false },
  { id: 's4', user: users[5], image: '', timestamp: '5h', isViewed: true },
  { id: 's5', user: users[7], image: '', timestamp: '6h', isViewed: true },
  { id: 's6', user: users[4], image: '', timestamp: '8h', isViewed: false },
];

export function formatNumber(num: number): string {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return num.toString();
}

export { getAvatarColor };
