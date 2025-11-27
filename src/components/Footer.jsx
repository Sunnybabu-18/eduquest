import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-10 mt-10">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10">

        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold">EduQuest</h2>
          <p className="mt-3 text-gray-400">
            Learn, Grow, Succeed. Your journey to knowledge starts here.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-bold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-300">
            <li>Home</li>
            <li>About</li>
            <li>Courses</li>
            <li>Team</li>
            <li>Pricing</li>
            <li>Blog</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="text-xl font-bold mb-3">Follow Us</h3>
          <div className="flex space-x-4 text-2xl">
            <span>📘</span>
            <span>🐦</span>
            <span>📸</span>
            <span>🎥</span>
          </div>
        </div>
      </div>

      <p className="text-center text-gray-500 mt-10">
        © 2025 EduQuest — All Rights Reserved.
      </p>
    </footer>
  );
};

export default Footer;