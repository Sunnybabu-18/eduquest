import { Link } from "react-router-dom";
import React, { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const isAdmin = localStorage.getItem("admin");

  const handleLogout = () => {
    localStorage.removeItem("admin");
    window.location.href = "/admin/login";
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* LOGO */}
        <h1 className="text-2xl font-bold text-blue-600">EduQuest</h1>

        {/* DESKTOP MENU */}
        <ul className="hidden md:flex items-center space-x-8 font-semibold text-gray-700">
          <li><a href="#home" className="hover:text-blue-600">Home</a></li>
          <li><a href="#about" className="hover:text-blue-600">About</a></li>
          <li><a href="#courses" className="hover:text-blue-600">Courses</a></li>
          <li><a href="#team" className="hover:text-blue-600">Team</a></li>
          <li><a href="#pricing" className="hover:text-blue-600">Pricing</a></li>
          <li><a href="#testimonials" className="hover:text-blue-600">Testimonials</a></li>
          <li><a href="#blog" className="hover:text-blue-600">Blog</a></li>
          <li><a href="#contact" className="hover:text-blue-600">Contact</a></li>

          {/* ADMIN BUTTON */}
          {!isAdmin ? (
            <li>
              <Link to="/admin/login" className="hover:text-blue-600">
                Admin
              </Link>
            </li>
          ) : (
            <>
              <li>
                <Link to="/admin" className="hover:text-blue-600">
                  Admin Panel
                </Link>
              </li>

              {/* LOGOUT BUTTON */}
              <li>
                <button
                  onClick={handleLogout}
                  className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                >
                  Logout
                </button>
              </li>
            </>
          )}
        </ul>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <ul className="md:hidden bg-white shadow-md px-6 pb-4 space-y-4 font-semibold text-gray-700">
          <li><a href="#home" onClick={() => setOpen(false)}>Home</a></li>
          <li><a href="#about" onClick={() => setOpen(false)}>About</a></li>
          <li><a href="#courses" onClick={() => setOpen(false)}>Courses</a></li>
          <li><a href="#team" onClick={() => setOpen(false)}>Team</a></li>
          <li><a href="#pricing" onClick={() => setOpen(false)}>Pricing</a></li>
          <li><a href="#testimonials" onClick={() => setOpen(false)}>Testimonials</a></li>
          <li><a href="#blog" onClick={() => setOpen(false)}>Blog</a></li>
          <li><a href="#contact" onClick={() => setOpen(false)}>Contact</a></li>

          {/* ADMIN OPTIONS */}
          {!isAdmin ? (
            <li>
              <Link to="/admin/login" onClick={() => setOpen(false)}>
                Admin
              </Link>
            </li>
          ) : (
            <>
              <li>
                <Link to="/admin" onClick={() => setOpen(false)}>
                  Admin Panel
                </Link>
              </li>

              <li>
                <button
                  onClick={() => {
                    setOpen(false);
                    handleLogout();
                  }}
                  className="bg-red-500 text-white w-full px-4 py-2 rounded hover:bg-red-600"
                >
                  Logout
                </button>
              </li>
            </>
          )}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;