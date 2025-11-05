import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Login from "./Login";
import Logout from "./Logout";
import { useAuth } from "../context/AuthProvider";

function Navbar() {
  const [authUser] = useAuth();
  const navigate = useNavigate();

  // THEME MODE
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  const element = document.documentElement;

  useEffect(() => {
    if (theme === "dark") {
      element.classList.add("dark");
      localStorage.setItem("theme", "dark");
      document.body.classList.add("dark");
    } else {
      element.classList.remove("dark");
      localStorage.setItem("theme", "light");
      document.body.classList.remove("dark");
    }
  }, [theme]);

  // STICKY NAVBAR
  const [sticky, setSticky] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // SEARCH BAR ACTION
  const [searchInput, setSearchInput] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/course?search=${searchInput}`);
  };

  return (
    <>
      <div
        className={`max-w-screen-2xl container mx-auto md:px-20 px-4 fixed top-0 left-0 right-0 z-50
        dark:bg-slate-800 dark:text-white 
        ${sticky ? "shadow-md bg-base-200 dark:bg-slate-700" : ""}`}
      >
        <div className="navbar py-3">
          
          {/* LEFT */}
          <div className="navbar-start">
            <Link to="/" className="text-2xl font-bold cursor-pointer">
              bookStore
            </Link>
          </div>

          {/* CENTER MENU - LARGE SCREENS */}
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal px-1 space-x-4">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/course">Course</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/about">About</Link></li>
            </ul>
          </div>

          {/* RIGHT SIDE */}
          <div className="navbar-end space-x-3 flex items-center">

            {/* SEARCH BAR */}
            <form 
              onSubmit={handleSearch}
              className="hidden md:flex px-3 py-2 border rounded-md items-center gap-2"
            >
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search books"
                className="grow outline-none rounded-md px-1 dark:bg-slate-900 dark:text-white"
              />
            </form>

            {/* THEME TOGGLE */}
            <button
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              className="w-8 h-8 flex items-center justify-center"
            >
              {theme === "light" ? (
                <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M5.64 7.05a1 1 0 1 0-1.41-1.41L3.51 6.36a1 1 0 0 0 1.41 1.41l.72-.72zM12 5a1 1 0 0 0 1-1V3a1 1 0 1 0-2 0v1a1 1 0 0 0 1 1z"/>
                </svg>
              ) : (
                <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M21.64 13a1 1 0 0 0-1.05-.14 8.05 8.05 0 0 1-3.37.73A8.15 8.15 0 0 1 9.08 5.49"/>
                </svg>
              )}
            </button>

            {/* LOGIN / LOGOUT */}
            {authUser ? (
              <Logout />
            ) : (
              <>
                <button
                  className="bg-black text-white px-3 py-2 rounded-md hover:bg-slate-800 duration-300"
                  onClick={() => document.getElementById("my_modal_3").showModal()}
                >
                  Login
                </button>
                <Login />
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;
