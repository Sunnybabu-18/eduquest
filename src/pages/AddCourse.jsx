// src/pages/AddCourse.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addCourse } from "../api/courseAPI";
import { toast } from "react-toastify";

const AddCourse = () => {
  const [course, setCourse] = useState({
    title: "",
    instructor: "",
    duration: "",
    price: "",
    description: ""
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setCourse({ ...course, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    await addCourse(course);
    toast.success("Course Added Successfully!");
    navigate("/admin");
  } catch (err) {
    toast.error("Failed to add course");
  }
};

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Add Course</h2>
      <form onSubmit={handleSubmit}>
        <label className="block mb-2">Title</label>
        <input name="title" value={course.title} onChange={handleChange} className="w-full p-2 border mb-3" />

        <label className="block mb-2">Instructor</label>
        <input name="instructor" value={course.instructor} onChange={handleChange} className="w-full p-2 border mb-3" />

        <label className="block mb-2">Duration</label>
        <input name="duration" value={course.duration} onChange={handleChange} className="w-full p-2 border mb-3" />

        <label className="block mb-2">Price</label>
        <input name="price" value={course.price} onChange={handleChange} className="w-full p-2 border mb-3" />

        <label className="block mb-2">Description</label>
        <textarea name="description" value={course.description} onChange={handleChange} className="w-full p-2 border mb-3" />

<button
  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
>
  Save Course
</button>      </form>
    </div>
  );
};

export default AddCourse;