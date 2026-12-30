import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const HomePage = () => {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/courses")
      .then((res) => setCourses(res.data))
      .catch(() => toast.error("Courses load nahi hue"));
  }, []);

  const addToCart = (course) => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    cart.push(course);
    localStorage.setItem("cart", JSON.stringify(cart));
    toast.success("Added to cart");
  };

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "16px",
      }}
    >
      {courses.map((course) => (
        <div
          key={course.id}
          style={{ background: "#fff", padding: "14px", borderRadius: "8px" }}
        >
          <img
            src={course.image}
            alt={course.title}
            style={{ width: "100%", height: "140px", objectFit: "cover" }}
          />
          <h3>{course.title}</h3>
          <p>
            {course.instructor} • {course.duration}
          </p>
          <strong>₹{course.price}</strong>
          <br />
          <button
            onClick={() => addToCart(course)}
            style={{
              marginTop: "10px",
              padding: "8px 16px",
              backgroundColor: "#111827",
              color: "#facc15",
              border: "none",
              borderRadius: "6px",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
};

export default HomePage;
