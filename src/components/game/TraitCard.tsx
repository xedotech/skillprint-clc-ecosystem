import { Trait } from "@/data/user";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface TraitCardProps {
  trait: Trait;
}

export const TraitCard = ({ trait }: TraitCardProps) => {
  const progressPercentage = (trait.level / trait.maxLevel) * 100;
  
  const categoryColors = {
    knowledge: "bg-blue-500/20 text-blue-600",
    skill: "bg-green-500/20 text-green-600",
    social: "bg-purple-500/20 text-purple-600",
    achievement: "bg-yellow-500/20 text-yellow-600"
  };

  return (
    <Card className="glass-card p-4 hover:scale-105 transition-transform">
      <div className="flex items-center gap-3 mb-3">
        <div className="text-2xl">{trait.icon}</div>
        <div className="flex-1">
          <h4 className="font-semibold">{trait.name}</h4>
          <p className="text-xs text-muted-foreground">{trait.description}</p>
        </div>
        {trait.onChainId && (
          <Badge variant="outline" className="text-xs">
            On-Chain
          </Badge>
        )}
      </div>

      <div className="flex items-center justify-between mb-2">
        <Badge className={categoryColors[trait.category]}>
          {trait.category.toUpperCase()}
        </Badge>
        <span className="text-sm font-medium">
          Level {trait.level}/{trait.maxLevel}
        </span>
      </div>

      <div className="w-full bg-secondary rounded-full h-2">
        <div 
          className="bg-gradient-primary h-2 rounded-full transition-all"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>
    </Card>
  );
};