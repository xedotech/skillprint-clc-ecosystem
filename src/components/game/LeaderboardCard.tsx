import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface LeaderboardEntry {
  id: string;
  name: string;
  avatar: string;
  level: number;
  xp: number;
  reputation: number;
  guild?: string;
}

interface LeaderboardCardProps {
  entries: LeaderboardEntry[];
  type: "xp" | "reputation" | "level";
}

export const LeaderboardCard = ({ entries, type }: LeaderboardCardProps) => {
  const getTitle = () => {
    switch (type) {
      case "xp": return "🏆 XP Leaders";
      case "reputation": return "🌟 Reputation Masters";
      case "level": return "⚡ Level Champions";
    }
  };

  const getValue = (entry: LeaderboardEntry) => {
    switch (type) {
      case "xp": return entry.xp.toLocaleString();
      case "reputation": return entry.reputation.toLocaleString();
      case "level": return `Level ${entry.level}`;
    }
  };

  const getRankEmoji = (index: number) => {
    switch (index) {
      case 0: return "🥇";
      case 1: return "🥈"; 
      case 2: return "🥉";
      default: return `#${index + 1}`;
    }
  };

  return (
    <Card className="glass-card p-6">
      <h3 className="text-lg font-bold mb-4">{getTitle()}</h3>
      
      <div className="space-y-3">
        {entries.slice(0, 10).map((entry, index) => (
          <div 
            key={entry.id}
            className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${
              index < 3 ? 'bg-gradient-primary/10' : 'hover:bg-muted/50'
            }`}
          >
            <div className="text-lg font-bold w-8">
              {getRankEmoji(index)}
            </div>
            
            <img 
              src={entry.avatar} 
              alt={entry.name}
              className="w-10 h-10 rounded-full object-cover"
            />
            
            <div className="flex-1">
              <div className="font-semibold">{entry.name}</div>
              {entry.guild && (
                <div className="text-xs text-muted-foreground">
                  Guild: {entry.guild}
                </div>
              )}
            </div>
            
            <Badge variant="outline" className="font-medium">
              {getValue(entry)}
            </Badge>
          </div>
        ))}
      </div>
    </Card>
  );
};

// Mock leaderboard data
export const mockLeaderboardData: LeaderboardEntry[] = [
  {
    id: "user-1",
    name: "Alex Chen",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
    level: 12,
    xp: 3850,
    reputation: 850,
    guild: "Web3 Warriors"
  },
  {
    id: "user-2", 
    name: "Sarah Kim",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
    level: 15,
    xp: 4200,
    reputation: 920,
    guild: "Code Ninjas"
  },
  {
    id: "user-3",
    name: "Marcus Johnson", 
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
    level: 11,
    xp: 3600,
    reputation: 780,
    guild: "AI Pioneers"
  },
  {
    id: "user-4",
    name: "Emma Rodriguez",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face", 
    level: 13,
    xp: 3900,
    reputation: 840,
    guild: "Blockchain Builders"
  },
  {
    id: "user-5",
    name: "David Park",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
    level: 10,
    xp: 3200,
    reputation: 720,
    guild: "Web3 Warriors"
  }
];