import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { filterCourses, type FilterableCourse } from "./courseFilters.ts";

const sampleCourses: FilterableCourse[] = [
  {
    title: "Complete Web Development Bootcamp",
    description: "Master HTML, CSS, JavaScript, React, and Node.js.",
    category: "Web Development",
    level: "Beginner",
    price: 0,
  },
  {
    title: "AI & Machine Learning Fundamentals",
    description: "Build intelligent applications with Python.",
    category: "Artificial Intelligence",
    level: "Intermediate",
    price: 89,
  },
  {
    title: "Cryptocurrency & Blockchain",
    description: "Understand DeFi and blockchain technology.",
    category: "Cryptocurrency",
    level: "Intermediate",
    price: 69,
  },
];

describe("filterCourses", () => {
  it("returns all courses when filters are default", () => {
    const result = filterCourses(sampleCourses, {});
    assert.equal(result.length, 3);
  });

  it("filters case-insensitively across title and description", () => {
    const byTitle = filterCourses(sampleCourses, { searchQuery: "bootcamp" });
    assert.deepEqual(
      byTitle.map((c) => c.title),
      ["Complete Web Development Bootcamp"]
    );

    const byDesc = filterCourses(sampleCourses, { searchQuery: "PYTHON" });
    assert.deepEqual(
      byDesc.map((c) => c.title),
      ["AI & Machine Learning Fundamentals"]
    );
  });

  it("filters by category, level, and price tier combined", () => {
    const free = filterCourses(sampleCourses, { selectedPrice: "Free" });
    assert.deepEqual(
      free.map((c) => c.title),
      ["Complete Web Development Bootcamp"]
    );

    const paidIntermediate = filterCourses(sampleCourses, {
      selectedLevel: "Intermediate",
      selectedPrice: "Paid",
      selectedCategory: "Cryptocurrency",
    });
    assert.deepEqual(
      paidIntermediate.map((c) => c.title),
      ["Cryptocurrency & Blockchain"]
    );
  });
});
