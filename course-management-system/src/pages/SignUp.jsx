import axios from "axios";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { v4 as randomuId } from "uuid";

const SignUp = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!username.trim() || !email.trim() || !password || !confirmPassword) {
      toast.error("Please fill all fields");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Password must be same as confirmPassword");
      return;
    }

    setLoading(true);
    try {
      const existing = await axios.get(
        `http://localhost:3000/users?email=${encodeURIComponent(email.trim())}`,
      );
      if (existing.data.length > 0) {
        toast.error("Email already registered");
        return;
      }

      await axios.post("http://localhost:3000/users", {
        id: randomuId(),
        username: username.trim(),
        email: email.trim(),
        password,
      });

      toast.success("Account created successfully!");
      navigate("/login");
    } catch (error) {
      console.error(error);
      toast.error("Sign up failed. Check if json-server is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col justify-center items-center p-10">
      <h2 className="text-3xl mb-4">Sign Up</h2>
      <form
        onSubmit={handleSubmit}
        className="bg-white p-4 flex gap-3 flex-col"
      >
        <input
          className="h-20 focus:outline-0 border-b-2 w-lg px-4 text-2xl"
          type="text"
          placeholder="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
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
        <input
          className="h-20 focus:outline-0 border-b-2 w-lg px-4 text-2xl"
          type="password"
          placeholder="ConfirmPassword"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
        <button type="submit" disabled={loading} className="mt-4">
          {loading ? "Signing up..." : "Sign Up"}
        </button>
      </form>
      <p className="mt-3">
        Already have an account ? <Link to="/login">Login</Link>
      </p>
    </div>
  );
};

export default SignUp;
