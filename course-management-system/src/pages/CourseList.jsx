import axios from "axios";
import React, { useEffect, useState } from "react";
import CourseCard from "./CourseCard";

const CourseList = () => {
  const [allCourses, setAllCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  const getAllCourses = async () => {
    try {
      const res = await axios.get("http://localhost:3000/courses");
      if (res.status === 200) {
        setAllCourses(res.data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAllCourses();
  }, []);

  if (loading) {
    return <p className="text-center p-8 text-lg">Loading courses...</p>;
  }

  return (
    <div className="p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {allCourses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
};

export default CourseList;
