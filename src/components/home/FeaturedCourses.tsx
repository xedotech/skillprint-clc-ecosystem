import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CourseCard } from "@/components/CourseCard";
import { getFeaturedCourses } from "@/data/courses";

interface FeaturedCoursesProps {
  onCourseStart: (courseId: string) => void;
  onViewAll: () => void;
}

export const FeaturedCourses = ({ onCourseStart, onViewAll }: FeaturedCoursesProps) => {
  const featuredCourses = getFeaturedCourses();

  return (
    <div className="space-y-6 px-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">⚡ Featured Quests</h2>
          <p className="text-muted-foreground">Epic learning adventures that unlock powerful traits and rewards</p>
        </div>
        <Button 
          variant="ghost" 
          onClick={onViewAll}
          className="text-primary hover:text-primary/80"
        >
          View All Quests
          <ChevronRight size={16} className="ml-1" />
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {featuredCourses.map((course) => (
          <CourseCard
            key={course.id}
            {...course}
            onStart={onCourseStart}
          />
        ))}
      </div>
    </div>
  );
};