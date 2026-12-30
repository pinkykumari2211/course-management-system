import React from "react";

const CourseCard = ({ course }) => {
  return (
    <div className="bg-white rounded-2xl shadow p-4 flex flex-col justify-between gap-3">
      <div>
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-44 object-cover rounded-xl mb-3"
        />
        <span className="text-xs font-medium bg-amber-100 text-amber-800 px-2 py-1 rounded-full">
          {course.category}
        </span>
        <h3 className="text-lg font-semibold text-slate-900 mt-2">
          {course.title}
        </h3>
        <p className="text-sm text-slate-600 mt-1">
          By {course.instructor} • {course.duration}
        </p>
        <p className="text-base font-bold text-slate-900 mt-2">
          ₹{course.price}
        </p>
      </div>

      <button
        type="button"
        className="w-fit px-4 py-2 rounded-full bg-sky-500 hover:bg-sky-600 text-white text-sm font-medium"
      >
        View Details
      </button>
    </div>
  );
};

export default CourseCard;
