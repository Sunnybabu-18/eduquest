import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const MainLayout = ({ children }) => {
  return (
    <div>

      {/* FIXED NAVBAR */}
      <div className="fixed top-0 left-0 w-full z-50 bg-white shadow">
        <Navbar />
      </div>

      {/* ADD TOP PADDING SO CONTENT IS VISIBLE */}
      <div className="pt-24 min-h-screen bg-gray-50">
        {children}
      </div>

      <Footer />
    </div>
  );
};

export default MainLayout;