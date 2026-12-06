import { useState } from "react";
import { Navigation } from "@/components/ui/navigation";
import { Hero } from "@/components/home/Hero";
import { FeaturedCourses } from "@/components/home/FeaturedCourses";
import { CourseFilters } from "@/components/explore/CourseFilters";
import { CourseCard } from "@/components/CourseCard";
import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { MissionCard } from "@/components/game/MissionCard";
import { SkillTreeView } from "@/components/game/SkillTreeView";
import { TraitCard } from "@/components/game/TraitCard";
import { LeaderboardCard, mockLeaderboardData } from "@/components/game/LeaderboardCard";
import { courses } from "@/data/courses";
import { mockUser } from "@/data/user";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const [activeTab, setActiveTab] = useState("home");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLevel, setSelectedLevel] = useState("All");
  const [selectedPrice, setSelectedPrice] = useState("All");
  const { toast } = useToast();

  const handleCourseStart = (courseId: string) => {
    const course = courses.find(c => c.id === courseId);
    toast({
      title: "Quest Started! ⚔️",
      description: `Welcome to "${course?.title}". Complete missions and earn on-chain rewards!`,
    });
  };

  const handleMissionStart = (missionId: string) => {
    const mission = mockUser.activeMissions.find(m => m.id === missionId);
    toast({
      title: "Mission Active! 🎯",
      description: `${mission?.title} - Earn ${mission?.xpReward} XP and ${mission?.clcReward} ClC!`,
    });
  };

  const handleNodeSelect = (nodeId: string) => {
    toast({
      title: "Skill Node Selected! ⚡",
      description: "Continue your learning journey to unlock this skill!",
    });
  };

  const handleExplore = () => {
    setActiveTab("explore");
  };

  const handleViewAllCourses = () => {
    setActiveTab("explore");
  };

  // Filter courses based on search and filters
  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || course.category === selectedCategory;
    const matchesLevel = selectedLevel === "All" || course.level === selectedLevel;
    const matchesPrice = selectedPrice === "All" || 
                        (selectedPrice === "Free" && course.price === 0) ||
                        (selectedPrice === "Paid" && course.price > 0);
    
    return matchesSearch && matchesCategory && matchesLevel && matchesPrice;
  });

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return (
          <div className="space-y-12 pb-20">
            <Hero onExplore={handleExplore} />
            <FeaturedCourses 
              onCourseStart={handleCourseStart} 
              onViewAll={handleViewAllCourses}
            />
          </div>
        );
      
      case "explore":
        return (
          <div className="space-y-6 pb-20 pt-6">
            <div className="px-4">
              <h1 className="text-3xl font-bold">🗺️ Quest Library</h1>
              <p className="text-muted-foreground">Discover learning quests that reward you with traits and ClC</p>
            </div>
            
            <CourseFilters
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              selectedLevel={selectedLevel}
              onLevelChange={setSelectedLevel}
              selectedPrice={selectedPrice}
              onPriceChange={setSelectedPrice}
            />
            
            <div className="px-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCourses.map((course) => (
                  <CourseCard
                    key={course.id}
                    {...course}
                    onStart={handleCourseStart}
                  />
                ))}
              </div>
              
              {filteredCourses.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">No quests found matching your criteria.</p>
                </div>
              )}
            </div>
          </div>
        );
      
      case "learn":
        return (
          <div className="space-y-6 pb-20 pt-6">
            <div className="px-4">
              <h1 className="text-3xl font-bold">⚔️ Active Missions</h1>
              <p className="text-muted-foreground">Complete quests to earn XP, ClC, and unlock traits</p>
            </div>
            
            <div className="px-4 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {mockUser.activeMissions.map((mission) => (
                  <MissionCard
                    key={mission.id}
                    {...mission}
                    onStart={handleMissionStart}
                  />
                ))}
              </div>

              <div className="space-y-4">
                <h2 className="text-xl font-bold">🌳 Skill Trees</h2>
                {mockUser.skillTrees.map((skillTree) => (
                  <SkillTreeView
                    key={skillTree.id}
                    skillTree={skillTree}
                    onNodeSelect={handleNodeSelect}
                  />
                ))}
              </div>
            </div>
          </div>
        );
      
      case "rewards":
        return (
          <div className="space-y-6 pb-20 pt-6">
            <div className="px-4">
              <h1 className="text-3xl font-bold">🏆 Game Stats & Leaderboards</h1>
              <p className="text-muted-foreground">Track your progress and compete with other learners</p>
            </div>
            
            <div className="px-4 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="hero-card p-6 text-center">
                  <div className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                    {mockUser.clcBalance}
                  </div>
                  <p className="text-lg font-medium">ClC Balance</p>
                  <p className="text-xs text-muted-foreground">On-Chain Rewards</p>
                </div>
                
                <div className="hero-card p-6 text-center">
                  <div className="text-4xl font-bold text-primary">
                    {mockUser.reputation}
                  </div>
                  <p className="text-lg font-medium">Reputation</p>
                  <p className="text-xs text-muted-foreground">Community Standing</p>
                </div>
                
                <div className="hero-card p-6 text-center">
                  <div className="text-4xl font-bold text-accent">
                    Level {mockUser.level}
                  </div>
                  <p className="text-lg font-medium">Current Level</p>
                  <p className="text-xs text-muted-foreground">{mockUser.xpPoints} XP</p>
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="text-xl font-bold">✨ Your Traits</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {mockUser.traits.map((trait) => (
                    <TraitCard key={trait.id} trait={trait} />
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <LeaderboardCard entries={mockLeaderboardData} type="xp" />
                <LeaderboardCard entries={mockLeaderboardData} type="reputation" />
                <LeaderboardCard entries={mockLeaderboardData} type="level" />
              </div>
            </div>
          </div>
        );
      
      case "profile":
        return (
          <div className="space-y-6 pb-20 pt-6">
            <ProfileHeader user={mockUser} />
            
            <div className="px-4 space-y-4">
              <h3 className="text-xl font-semibold">Achievements</h3>
              <div className="grid grid-cols-1 gap-4">
                {mockUser.badges.map((badge) => (
                  <div key={badge.id} className="glass-card p-4 flex items-center gap-4">
                    <div className="text-3xl">{badge.icon}</div>
                    <div className="flex-1">
                      <h4 className="font-semibold">{badge.name}</h4>
                      <p className="text-sm text-muted-foreground">{badge.description}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Unlocked on {new Date(badge.unlockedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                      badge.rarity === "legendary" ? "bg-yellow-500/20 text-yellow-600" :
                      badge.rarity === "epic" ? "bg-purple-500/20 text-purple-600" :
                      badge.rarity === "rare" ? "bg-blue-500/20 text-blue-600" :
                      "bg-gray-500/20 text-gray-600"
                    }`}>
                      {badge.rarity}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {renderContent()}
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};

export default Index;
