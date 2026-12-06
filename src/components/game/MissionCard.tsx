import { Mission } from "@/data/user";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProgressRing } from "@/components/ProgressRing";

interface MissionCardProps extends Mission {
  onStart: (missionId: string) => void;
}

export const MissionCard = ({ 
  id, title, description, type, difficulty, xpReward, clcReward, 
  progress, maxProgress, deadline, isCompleted, onStart 
}: MissionCardProps) => {
  const progressPercentage = (progress / maxProgress) * 100;
  
  const difficultyColors = {
    easy: "bg-green-500/20 text-green-600",
    medium: "bg-yellow-500/20 text-yellow-600", 
    hard: "bg-red-500/20 text-red-600",
    legendary: "bg-purple-500/20 text-purple-600"
  };

  const typeIcons = {
    course: "📚",
    quiz: "🧠", 
    social: "🤝",
    streak: "🔥",
    challenge: "⚔️"
  };

  return (
    <Card className="glass-card p-6 hover:scale-105 transition-transform">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="text-2xl">{typeIcons[type]}</div>
          <div>
            <h3 className="font-semibold text-lg">{title}</h3>
            <p className="text-sm text-muted-foreground">{description}</p>
          </div>
        </div>
        <ProgressRing progress={progressPercentage} size={48} />
      </div>

      <div className="flex items-center gap-2 mb-4">
        <Badge className={difficultyColors[difficulty]}>
          {difficulty.toUpperCase()}
        </Badge>
        <Badge variant="outline" className="text-xs">
          {type.toUpperCase()}
        </Badge>
      </div>

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4">
          <div className="text-sm">
            <span className="text-muted-foreground">XP:</span>
            <span className="font-medium text-primary ml-1">+{xpReward}</span>
          </div>
          <div className="text-sm">
            <span className="text-muted-foreground">ClC:</span>
            <span className="font-medium text-accent ml-1">+{clcReward}</span>
          </div>
        </div>
        {deadline && (
          <div className="text-xs text-muted-foreground">
            Due: {new Date(deadline).toLocaleDateString()}
          </div>
        )}
      </div>

      <div className="mb-4">
        <div className="flex justify-between text-sm mb-1">
          <span>Progress</span>
          <span>{progress}/{maxProgress}</span>
        </div>
        <div className="w-full bg-secondary rounded-full h-2">
          <div 
            className="bg-gradient-primary h-2 rounded-full transition-all"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      <Button 
        onClick={() => onStart(id)}
        disabled={isCompleted}
        className="w-full"
        variant={isCompleted ? "outline" : "default"}
      >
        {isCompleted ? "✅ Completed" : "Continue Mission"}
      </Button>
    </Card>
  );
};