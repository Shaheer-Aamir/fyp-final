"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  GraduationCap, 
  Clock, 
  Users, 
  Star, 
  Play, 
  BookOpen,
  Search,
  Filter,
  Award,
  TrendingUp
} from "lucide-react";

// Mock data for cooking courses
const mockCourses = [
  {
    id: 1,
    title: "Master the Art of Italian Cooking",
    instructor: "Chef Marco Rossi",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop",
    duration: "4 weeks",
    level: "Intermediate",
    students: 1247,
    rating: 4.8,
    price: 89,
    category: "Italian",
    description: "Learn authentic Italian techniques from pasta making to risotto preparation.",
    lessons: 12,
    isEnrolled: true,
    progress: 65
  },
  {
    id: 2,
    title: "Asian Fusion Fundamentals",
    instructor: "Chef Li Wei",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop",
    duration: "6 weeks",
    level: "Beginner",
    students: 892,
    rating: 4.9,
    price: 79,
    category: "Asian",
    description: "Discover the secrets of Asian cooking with modern fusion techniques.",
    lessons: 18,
    isEnrolled: false,
    progress: 0
  },
  {
    id: 3,
    title: "Plant-Based Mastery",
    instructor: "Chef Sarah Green",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop",
    duration: "3 weeks",
    level: "All Levels",
    students: 2156,
    rating: 4.7,
    price: 69,
    category: "Vegan",
    description: "Create delicious plant-based meals that everyone will love.",
    lessons: 15,
    isEnrolled: true,
    progress: 100
  },
  {
    id: 4,
    title: "French Pastry Arts",
    instructor: "Chef Pierre Dubois",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=300&fit=crop",
    duration: "8 weeks",
    level: "Advanced",
    students: 634,
    rating: 4.9,
    price: 149,
    category: "Baking",
    description: "Master the delicate art of French pastries and desserts.",
    lessons: 24,
    isEnrolled: false,
    progress: 0
  },
  {
    id: 5,
    title: "Quick & Healthy Weeknight Meals",
    instructor: "Chef Jessica Miller",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop",
    duration: "2 weeks",
    level: "Beginner",
    students: 3421,
    rating: 4.6,
    price: 49,
    category: "Healthy",
    description: "Learn to prepare nutritious meals in 30 minutes or less.",
    lessons: 10,
    isEnrolled: false,
    progress: 0
  },
  {
    id: 6,
    title: "Mediterranean Cuisine Secrets",
    instructor: "Chef Elena Kostas",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&h=300&fit=crop",
    duration: "5 weeks",
    level: "Intermediate",
    students: 1089,
    rating: 4.8,
    price: 99,
    category: "Mediterranean",
    description: "Explore the healthy and flavorful world of Mediterranean cooking.",
    lessons: 20,
    isEnrolled: true,
    progress: 30
  }
];

export default function CoursesPage() {
  const [courses, setCourses] = useState(mockCourses);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");
  const [filterLevel, setFilterLevel] = useState("All");
  const [sortBy, setSortBy] = useState("popularity");

  // Get unique categories and levels for filters
  const categories = ["All", ...new Set(courses.map(course => course.category))];
  const levels = ["All", ...new Set(courses.map(course => course.level))];

  // Filter and sort courses
  const filteredCourses = courses
    .filter(course => {
      const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           course.instructor.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = filterCategory === "All" || course.category === filterCategory;
      const matchesLevel = filterLevel === "All" || course.level === filterLevel;
      
      return matchesSearch && matchesCategory && matchesLevel;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "popularity":
          return b.students - a.students;
        case "rating":
          return b.rating - a.rating;
        case "price":
          return a.price - b.price;
        case "duration":
          return parseInt(a.duration) - parseInt(b.duration);
        default:
          return 0;
      }
    });

  const enrollInCourse = (courseId) => {
    setCourses(courses.map(course =>
      course.id === courseId ? { ...course, isEnrolled: true, progress: 0 } : course
    ));
  };

  const CourseCard = ({ course }) => (
    <div className="bg-white dark:bg-theme-secondary rounded-xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden">
      <div className="relative">
        <Image
          src={course.image}
          alt={course.title}
          width={400}
          height={250}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-3 left-3">
          <span className="bg-theme-accent text-white px-2 py-1 rounded-full text-xs font-medium">
            {course.category}
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <span className="bg-black/50 text-white px-2 py-1 rounded-full text-xs font-medium">
            {course.level}
          </span>
        </div>
        {course.isEnrolled && (
          <div className="absolute bottom-3 left-3 right-3">
            <div className="bg-white/90 dark:bg-black/90 rounded-full h-2">
              <div
                className="bg-theme-accent h-2 rounded-full transition-all duration-300"
                style={{ width: `${course.progress}%` }}
              ></div>
            </div>
            <p className="text-xs text-white mt-1 font-medium">{course.progress}% Complete</p>
          </div>
        )}
      </div>
      
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white line-clamp-2 flex-1">
            {course.title}
          </h3>
          <div className="text-right ml-2">
            <div className="text-2xl font-bold text-theme-accent">${course.price}</div>
          </div>
        </div>
        
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
          {course.description}
        </p>
        
        <div className="flex items-center text-sm text-gray-600 dark:text-gray-400 mb-4">
          <span className="flex items-center mr-4">
            <Clock className="w-4 h-4 mr-1" />
            {course.duration}
          </span>
          <span className="flex items-center mr-4">
            <BookOpen className="w-4 h-4 mr-1" />
            {course.lessons} lessons
          </span>
          <span className="flex items-center">
            <Users className="w-4 h-4 mr-1" />
            {course.students.toLocaleString()}
          </span>
        </div>
        
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.floor(course.rating)
                      ? "text-yellow-400 fill-current"
                      : "text-gray-300 dark:text-gray-600"
                  }`}
                />
              ))}
            </div>
            <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">
              {course.rating} ({course.students} students)
            </span>
          </div>
        </div>
        
        <div className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          by {course.instructor}
        </div>
        
        {course.isEnrolled ? (
          <div className="flex space-x-2">
            <Link
              href={`/dashboard/courses/${course.id}`}
              className="flex-1 bg-theme-accent hover:bg-yellow-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center justify-center"
            >
              <Play className="w-4 h-4 mr-2" />
              Continue Course
            </Link>
          </div>
        ) : (
          <button
            onClick={() => enrollInCourse(course.id)}
            className="w-full bg-theme-accent hover:bg-yellow-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200"
          >
            Enroll Now - ${course.price}
          </button>
        )}
      </div>
    </div>
  );

  const enrolledCourses = courses.filter(course => course.isEnrolled);
  const completedCourses = enrolledCourses.filter(course => course.progress === 100);

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center">
              <GraduationCap className="w-8 h-8 mr-3 text-theme-accent" />
              Cooking Courses
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Master new culinary skills with expert-led courses
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="bg-white dark:bg-theme-secondary rounded-lg p-4">
            <div className="flex items-center">
              <BookOpen className="w-8 h-8 text-theme-accent mr-3" />
              <div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">{enrolledCourses.length}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Enrolled Courses</div>
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-theme-secondary rounded-lg p-4">
            <div className="flex items-center">
              <Award className="w-8 h-8 text-green-500 mr-3" />
              <div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">{completedCourses.length}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Completed</div>
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-theme-secondary rounded-lg p-4">
            <div className="flex items-center">
              <TrendingUp className="w-8 h-8 text-blue-500 mr-3" />
              <div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {enrolledCourses.length > 0 ? Math.round(enrolledCourses.reduce((acc, course) => acc + course.progress, 0) / enrolledCourses.length) : 0}%
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Avg. Progress</div>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-4">
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search courses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-theme-secondary text-gray-900 dark:text-white focus:ring-2 focus:ring-theme-accent focus:border-transparent"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center space-x-4">
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-theme-secondary text-gray-900 dark:text-white focus:ring-2 focus:ring-theme-accent"
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>

            <select
              value={filterLevel}
              onChange={(e) => setFilterLevel(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-theme-secondary text-gray-900 dark:text-white focus:ring-2 focus:ring-theme-accent"
            >
              {levels.map(level => (
                <option key={level} value={level}>{level}</option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-theme-secondary text-gray-900 dark:text-white focus:ring-2 focus:ring-theme-accent"
            >
              <option value="popularity">Most Popular</option>
              <option value="rating">Highest Rated</option>
              <option value="price">Price: Low to High</option>
              <option value="duration">Shortest Duration</option>
            </select>
          </div>
        </div>
      </div>

      {/* Courses Grid */}
      {filteredCourses.length === 0 ? (
        <div className="text-center py-12">
          <GraduationCap className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            No courses found
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Try adjusting your search or filter criteria
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}