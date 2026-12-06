import { Settings, Share, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProgressRing } from "@/components/ProgressRing";
import { UserProfile } from "@/data/user";

interface ProfileHeaderProps {
  user: UserProfile;
}

export const ProfileHeader = ({ user }: ProfileHeaderProps) => {
  const nextLevelXp = (user.level + 1) * 1000;
  const currentLevelXp = user.level * 1000;
  const progressToNextLevel = ((user.xpPoints - currentLevelXp) / (nextLevelXp - currentLevelXp)) * 100;

  return (
    <div className="space-y-6 px-4">
      {/* Profile Info */}
      <div className="hero-card p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-4">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-16 h-16 rounded-full object-cover ring-4 ring-primary/20"
            />
            <div>
              <h2 className="text-xl font-bold">{user.name}</h2>
              <p className="text-muted-foreground">{user.email}</p>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="secondary">Level {user.level}</Badge>
                <Badge className="clc-badge">
                  <Award size={12} className="mr-1" />
                  {user.clcBalance} ClC
                </Badge>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <Button size="sm" variant="outline">
              <Share size={16} />
            </Button>
            <Button size="sm" variant="outline">
              <Settings size={16} />
            </Button>
          </div>
        </div>

        {/* XP Progress */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">Progress to Level {user.level + 1}</span>
            <span className="text-sm text-muted-foreground">
              {user.xpPoints - currentLevelXp} / {nextLevelXp - currentLevelXp} XP
            </span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className="bg-gradient-primary h-2 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(progressToNextLevel, 100)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="glass-card p-4 text-center">
          <div className="text-2xl font-bold text-primary">{user.streakDays}</div>
          <div className="text-sm text-muted-foreground">Day Streak</div>
        </div>
        <div className="glass-card p-4 text-center">
          <div className="text-2xl font-bold text-primary">{user.completedCourses}</div>
          <div className="text-sm text-muted-foreground">Completed</div>
        </div>
        <div className="glass-card p-4 text-center">
          <div className="text-2xl font-bold text-primary">{user.badges.length}</div>
          <div className="text-sm text-muted-foreground">Badges</div>
        </div>
      </div>
    </div>
  );
};