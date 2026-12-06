export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  clcBalance: number;
  xpPoints: number;
  level: number;
  streakDays: number;
  completedCourses: number;
  badges: Badge[];
  joinDate: string;
  // HoneyComb Protocol Game Data
  traits: Trait[];
  activeMissions: Mission[];
  skillTrees: SkillTree[];
  onChainAddress?: string;
  guildId?: string;
  reputation: number;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt: string;
  rarity: "common" | "rare" | "epic" | "legendary";
}

export interface Trait {
  id: string;
  name: string;
  category: "knowledge" | "skill" | "social" | "achievement";
  level: number;
  maxLevel: number;
  description: string;
  icon: string;
  onChainId?: string;
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  type: "course" | "quiz" | "social" | "streak" | "challenge";
  difficulty: "easy" | "medium" | "hard" | "legendary";
  xpReward: number;
  clcReward: number;
  traitRewards: string[];
  progress: number;
  maxProgress: number;
  deadline?: string;
  isCompleted: boolean;
  onChainId?: string;
}

export interface SkillTree {
  id: string;
  name: string;
  category: string;
  icon: string;
  nodes: SkillNode[];
  progress: number;
}

export interface SkillNode {
  id: string;
  name: string;
  description: string;
  isUnlocked: boolean;
  isCompleted: boolean;
  requirements: string[];
  rewards: {
    xp: number;
    clc: number;
    traits: string[];
  };
}

export const mockUser: UserProfile = {
  id: "user-1",
  name: "Alex Chen",
  email: "alex.chen@example.com",
  avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
  clcBalance: 1247,
  xpPoints: 3850,
  level: 12,
  streakDays: 28,
  completedCourses: 8,
  reputation: 850,
  onChainAddress: "DXjW8Q9...K3mN7",
  guildId: "guild-web3-warriors",
  badges: [
    {
      id: "badge-1",
      name: "First Steps",
      description: "Complete your first course",
      icon: "🎯",
      unlockedAt: "2024-01-15",
      rarity: "common"
    },
    {
      id: "badge-2",
      name: "Knowledge Seeker",
      description: "Complete 5 courses",
      icon: "📚",
      unlockedAt: "2024-02-20",
      rarity: "rare"
    },
    {
      id: "badge-3",
      name: "Streak Master",
      description: "Maintain a 30-day learning streak",
      icon: "🔥",
      unlockedAt: "2024-03-10",
      rarity: "epic"
    }
  ],
  traits: [
    {
      id: "trait-js",
      name: "JavaScript Mastery",
      category: "skill",
      level: 3,
      maxLevel: 5,
      description: "Proficiency in JavaScript development",
      icon: "⚡",
      onChainId: "trait_js_001"
    },
    {
      id: "trait-blockchain",
      name: "Blockchain Explorer",
      category: "knowledge",
      level: 2,
      maxLevel: 5,
      description: "Understanding of blockchain technology",
      icon: "🔗",
      onChainId: "trait_bc_001"
    },
    {
      id: "trait-mentor",
      name: "Community Mentor",
      category: "social",
      level: 1,
      maxLevel: 3,
      description: "Helping other learners in the community",
      icon: "🤝"
    }
  ],
  activeMissions: [
    {
      id: "mission-1",
      title: "Complete AI/ML Fundamentals",
      description: "Master the basics of artificial intelligence and machine learning",
      type: "course",
      difficulty: "medium",
      xpReward: 500,
      clcReward: 150,
      traitRewards: ["trait-ai"],
      progress: 2,
      maxProgress: 5,
      deadline: "2025-02-15",
      isCompleted: false,
      onChainId: "mission_ai_001"
    },
    {
      id: "mission-2",
      title: "Daily Learning Streak",
      description: "Learn something new every day for 7 days",
      type: "streak",
      difficulty: "easy",
      xpReward: 200,
      clcReward: 50,
      traitRewards: ["trait-dedication"],
      progress: 3,
      maxProgress: 7,
      isCompleted: false
    },
    {
      id: "mission-3",
      title: "Quiz Master Challenge",
      description: "Score 90% or higher on 3 different quizzes",
      type: "quiz",
      difficulty: "hard",
      xpReward: 750,
      clcReward: 200,
      traitRewards: ["trait-accuracy"],
      progress: 1,
      maxProgress: 3,
      isCompleted: false
    }
  ],
  skillTrees: [
    {
      id: "tree-webdev",
      name: "Web Development",
      category: "Frontend",
      icon: "🌐",
      progress: 60,
      nodes: [
        {
          id: "node-html",
          name: "HTML Fundamentals",
          description: "Learn the structure of web pages",
          isUnlocked: true,
          isCompleted: true,
          requirements: [],
          rewards: { xp: 100, clc: 25, traits: ["trait-html"] }
        },
        {
          id: "node-css",
          name: "CSS Styling",
          description: "Master visual design for web",
          isUnlocked: true,
          isCompleted: true,
          requirements: ["node-html"],
          rewards: { xp: 150, clc: 40, traits: ["trait-css"] }
        },
        {
          id: "node-js",
          name: "JavaScript Programming",
          description: "Add interactivity to web applications",
          isUnlocked: true,
          isCompleted: false,
          requirements: ["node-css"],
          rewards: { xp: 300, clc: 75, traits: ["trait-js"] }
        }
      ]
    }
  ],
  joinDate: "2024-01-01"
};

export const appStats = {
  totalUsers: "50K+",
  totalCourses: "200+",
  clcDistributed: "2.3M",
  avgRating: "4.8"
};