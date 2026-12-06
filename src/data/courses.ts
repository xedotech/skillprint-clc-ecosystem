import courseWebDev from "@/assets/course-web-dev.jpg";
import courseAiMl from "@/assets/course-ai-ml.jpg";
import courseMarketing from "@/assets/course-marketing.jpg";
import courseCrypto from "@/assets/course-crypto.jpg";

export interface Course {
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
  featured?: boolean;
  progress?: number;
}

export const courses: Course[] = [
  {
    id: "1",
    title: "Complete Web Development Bootcamp",
    description: "Master HTML, CSS, JavaScript, React, and Node.js from scratch. Build real-world projects and launch your career.",
    duration: "12h 30m",
    rating: 4.8,
    clcReward: 150,
    price: 0,
    image: courseWebDev,
    level: "Beginner",
    category: "Web Development",
    featured: true,
    progress: 25
  },
  {
    id: "2",
    title: "AI & Machine Learning Fundamentals",
    description: "Dive into artificial intelligence and machine learning. Learn Python, TensorFlow, and build intelligent applications.",
    duration: "15h 45m",
    rating: 4.9,
    clcReward: 200,
    price: 89,
    image: courseAiMl,
    level: "Intermediate",
    category: "Artificial Intelligence",
    featured: true
  },
  {
    id: "3",
    title: "Digital Marketing Mastery",
    description: "Learn social media marketing, SEO, Google Ads, and content strategy to grow any business online.",
    duration: "8h 20m",
    rating: 4.7,
    clcReward: 120,
    price: 0,
    image: courseMarketing,
    level: "Beginner",
    category: "Marketing",
    featured: true
  },
  {
    id: "4",
    title: "Cryptocurrency & Blockchain",
    description: "Understand Bitcoin, Ethereum, DeFi, and blockchain technology. Learn to trade and invest safely.",
    duration: "10h 15m",
    rating: 4.6,
    clcReward: 180,
    price: 69,
    image: courseCrypto,
    level: "Intermediate",
    category: "Cryptocurrency",
    featured: false
  },
  {
    id: "5",
    title: "Python for Data Science",
    description: "Master Python programming for data analysis, visualization, and machine learning applications.",
    duration: "14h 10m",
    rating: 4.8,
    clcReward: 160,
    price: 0,
    image: courseWebDev,
    level: "Intermediate",
    category: "Data Science",
    featured: false
  },
  {
    id: "6",
    title: "UI/UX Design Principles",
    description: "Create beautiful, user-friendly interfaces. Learn Figma, design systems, and user experience best practices.",
    duration: "9h 35m",
    rating: 4.7,
    clcReward: 140,
    price: 49,
    image: courseMarketing,
    level: "Beginner",
    category: "Design",
    featured: false
  }
];

export const getPopularCourses = () => courses.filter(course => course.rating >= 4.7);
export const getFreeCourses = () => courses.filter(course => course.price === 0);
export const getFeaturedCourses = () => courses.filter(course => course.featured);
export const getCoursesByCategory = (category: string) => courses.filter(course => course.category === category);