import { Zap, Users, BookOpen, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatsCard } from "@/components/StatsCard";
import { appStats } from "@/data/user";

interface HeroProps {
  onExplore: () => void;
}

export const Hero = ({ onExplore }: HeroProps) => {
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center space-y-6 pt-8 pb-6">
        <div className="animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            SkillSprint
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mt-2 font-medium">
            Learn. Earn. Evolve.
          </p>
        </div>
        
        <div className="animate-slide-up">
          <p className="text-muted-foreground max-w-2xl mx-auto px-4">
            Embark on learning adventures that reward you with on-chain traits and ClC tokens.
            Complete missions, unlock skills, and build your reputation in the ultimate learning RPG.
          </p>
        </div>

        <div className="animate-scale-in flex flex-col sm:flex-row gap-4 justify-center px-4">
          <Button 
            size="lg" 
            onClick={onExplore}
            className="bg-gradient-primary hover:shadow-glow transition-all duration-300 text-lg px-8 py-6"
          >
            <Zap className="mr-2" size={20} />
            Begin Your Quest ⚔️
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="border-primary/20 hover:bg-primary/5 text-lg px-8 py-6"
          >
            View Rewards
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 px-4">
        <StatsCard
          title="Active Learners"
          value={appStats.totalUsers}
          icon={Users}
          trend="+12% this month"
          trendUp={true}
        />
        <StatsCard
          title="Courses Available"
          value={appStats.totalCourses}
          icon={BookOpen}
          trend="+5 new courses"
          trendUp={true}
        />
        <StatsCard
          title="ClC Distributed"
          value={appStats.clcDistributed}
          icon={Trophy}
          trend="+250K this week"
          trendUp={true}
        />
        <StatsCard
          title="Avg Rating"
          value={appStats.avgRating}
          icon={Zap}
          trend="Excellent"
          trendUp={true}
        />
      </div>
    </div>
  );
};