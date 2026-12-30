import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="flex h-[80px] justify-center items-center gap-4 text-2xl bg-amber-100">
      <Link to="/">HomePage</Link>
      <Link to="/cart">Cart</Link>
      <Link to="/login">Login</Link>
      <Link to="/signup">Sign up</Link>
    </nav>
  );
};

export default Navbar;
