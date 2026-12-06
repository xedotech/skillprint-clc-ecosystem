export interface FilterableCourse {
  title: string;
  description: string;
  category: string;
  level: string;
  price: number;
}

export interface CourseFilterCriteria {
  searchQuery?: string;
  selectedCategory?: string;
  selectedLevel?: string;
  selectedPrice?: string;
}

/** Filters courses by search text, category, difficulty level, and price tier. */
export function filterCourses<T extends FilterableCourse>(
  courses: readonly T[],
  {
    searchQuery = "",
    selectedCategory = "All",
    selectedLevel = "All",
    selectedPrice = "All",
  }: CourseFilterCriteria
): T[] {
  const query = searchQuery.trim().toLowerCase();
  return courses.filter((course) => {
    const matchesSearch =
      !query ||
      course.title.toLowerCase().includes(query) ||
      course.description.toLowerCase().includes(query);
    const matchesCategory = selectedCategory === "All" || course.category === selectedCategory;
    const matchesLevel = selectedLevel === "All" || course.level === selectedLevel;
    const matchesPrice =
      selectedPrice === "All" ||
      (selectedPrice === "Free" && course.price === 0) ||
      (selectedPrice === "Paid" && course.price > 0);
    return matchesSearch && matchesCategory && matchesLevel && matchesPrice;
  });
}
