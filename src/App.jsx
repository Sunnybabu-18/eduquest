import { Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import AdminCourses from "./pages/AdminCourses";
import AddCourse from "./pages/AddCourse";
import EditCourse from "./pages/EditCourse";
import ViewCourse from "./pages/ViewCourse";

import Navbar from "./components/Navbar";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AdminLogin from "./pages/AdminLogin";

// 🔒 PROTECT ADMIN ROUTES
const RequireAdmin = ({ children }) => {
  const isAdmin = localStorage.getItem("admin");
  return isAdmin ? children : <Navigate to="/admin/login" replace />;
};

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* Public Home Page */}
        <Route path="/" element={<Home />} />

        {/* Admin Login */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* PROTECTED ADMIN ROUTES */}
        <Route
          path="/admin"
          element={
            <RequireAdmin>
              <AdminCourses />
            </RequireAdmin>
          }
        />

        <Route
          path="/admin/add"
          element={
            <RequireAdmin>
              <AddCourse />
            </RequireAdmin>
          }
        />

        <Route
          path="/admin/edit/:id"
          element={
            <RequireAdmin>
              <EditCourse />
            </RequireAdmin>
          }
        />

        <Route
          path="/admin/view/:id"
          element={
            <RequireAdmin>
              <ViewCourse />
            </RequireAdmin>
          }
        />
      </Routes>

      <ToastContainer position="top-right" autoClose={2000} />
    </>
  );
}

export default App;