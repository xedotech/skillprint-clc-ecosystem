import { Clock, Star, Award } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface CourseCardProps {
  id: string;
  title: string;
  description: string;
  duration: string;
  rating: number;
  clcReward: number;
  price: number;
  image: string;
  level: "Beginner" | "Intermediate" | "Expert";
  category: string;
  onStart: (id: string) => void;
}

export const CourseCard = ({
  id,
  title,
  description,
  duration,
  rating,
  clcReward,
  price,
  image,
  level,
  category,
  onStart
}: CourseCardProps) => {
  const isFreeCourse = price === 0;

  return (
    <div className="glass-card overflow-hidden hover:shadow-glow transition-all duration-300 interactive-scale">
      <div className="relative">
        <img 
          src={image} 
          alt={title}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-3 left-3">
          <Badge variant={isFreeCourse ? "secondary" : "destructive"} className="text-xs">
            {isFreeCourse ? "FREE" : `$${price}`}
          </Badge>
        </div>
        <div className="absolute top-3 right-3">
          <div className="clc-badge">
            <Award size={14} className="inline mr-1" />
            {clcReward} ClC
          </div>
        </div>
        <div className="absolute bottom-3 left-3">
          <Badge variant="outline" className="bg-card/80 backdrop-blur-sm">
            {level}
          </Badge>
        </div>
      </div>
      
      <div className="p-5">
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="secondary" className="text-xs">
            {category}
          </Badge>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Star size={14} className="fill-yellow-400 text-yellow-400" />
            <span>{rating}</span>
          </div>
        </div>
        
        <h3 className="font-semibold text-lg mb-2 line-clamp-2">{title}</h3>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{description}</p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-muted-foreground text-sm">
            <Clock size={14} />
            <span>{duration}</span>
          </div>
          <Button 
            onClick={() => onStart(id)}
            size="sm"
            className="bg-gradient-primary hover:shadow-glow transition-all duration-200"
          >
            Begin Quest ⚔️
          </Button>
        </div>
      </div>
    </div>
  );
};