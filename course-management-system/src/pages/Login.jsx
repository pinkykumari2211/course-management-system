import axios from "axios";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password) {
      toast.error("Please fill all fields");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.get(
        `http://localhost:3000/users?email=${encodeURIComponent(
          email.trim(),
        )}&password=${encodeURIComponent(password)}`,
      );

      if (res.data.length === 0) {
        toast.error("Invalid email or password");
        return;
      }

      const user = res.data[0];
      localStorage.setItem("currentUser", JSON.stringify(user));

      toast.success(`Welcome back, ${user.username}!`);
      navigate("/");
    } catch (error) {
      console.error(error);
      toast.error("Login failed. Check if json-server is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col justify-center items-center p-10">
      <h2 className="text-3xl mb-4">Login</h2>
      <form
        onSubmit={handleSubmit}
        className="bg-white p-4 flex gap-3 flex-col"
      >
        <input
          className="h-20 focus:outline-0 border-b-2 w-lg px-4 text-2xl"
          type="email"
          placeholder="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="h-20 focus:outline-0 border-b-2 w-lg px-4 text-2xl"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit" disabled={loading} className="mt-4">
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
      <p className="mt-3">
        Don&apos;t have an account ? <Link to="/signup">Sign Up</Link>
      </p>
    </div>
  );
};

export default Login;
