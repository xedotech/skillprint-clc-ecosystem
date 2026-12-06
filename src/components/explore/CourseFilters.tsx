import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Filter } from "lucide-react";

interface CourseFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  selectedLevel: string;
  onLevelChange: (level: string) => void;
  selectedPrice: string;
  onPriceChange: (price: string) => void;
}

const categories = ["All", "Web Development", "Artificial Intelligence", "Marketing", "Cryptocurrency", "Data Science", "Design"];
const levels = ["All", "Beginner", "Intermediate", "Expert"];
const priceFilters = ["All", "Free", "Paid"];

export const CourseFilters = ({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedLevel,
  onLevelChange,
  selectedPrice,
  onPriceChange
}: CourseFiltersProps) => {
  return (
    <div className="space-y-6 px-4">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={20} />
        <Input
          placeholder="Search courses..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10 h-12 bg-card/50 border-border/50 focus:border-primary"
        />
      </div>

      {/* Filter Categories */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Filter size={18} className="text-muted-foreground" />
          <span className="font-medium">Filters</span>
        </div>

        {/* Category Filter */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-muted-foreground">Category</h4>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Badge
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                className={`cursor-pointer transition-all duration-200 ${
                  selectedCategory === category 
                    ? "bg-primary text-primary-foreground" 
                    : "hover:bg-primary/10"
                }`}
                onClick={() => onCategoryChange(category)}
              >
                {category}
              </Badge>
            ))}
          </div>
        </div>

        {/* Level Filter */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-muted-foreground">Level</h4>
          <div className="flex flex-wrap gap-2">
            {levels.map((level) => (
              <Badge
                key={level}
                variant={selectedLevel === level ? "default" : "outline"}
                className={`cursor-pointer transition-all duration-200 ${
                  selectedLevel === level 
                    ? "bg-primary text-primary-foreground" 
                    : "hover:bg-primary/10"
                }`}
                onClick={() => onLevelChange(level)}
              >
                {level}
              </Badge>
            ))}
          </div>
        </div>

        {/* Price Filter */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-muted-foreground">Price</h4>
          <div className="flex flex-wrap gap-2">
            {priceFilters.map((price) => (
              <Badge
                key={price}
                variant={selectedPrice === price ? "default" : "outline"}
                className={`cursor-pointer transition-all duration-200 ${
                  selectedPrice === price 
                    ? "bg-primary text-primary-foreground" 
                    : "hover:bg-primary/10"
                }`}
                onClick={() => onPriceChange(price)}
              >
                {price}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};