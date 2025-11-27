import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getCourseById, updateCourse } from "../api/courseAPI";
import Loader from "../components/Loader";
import { toast } from "react-toastify";

const EditCourse = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState({
    title: "",
    instructor: "",
    duration: "",
    price: "",
    description: "",
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getCourseById(id);
        if (!data) return toast.error("Course not found!");
        setCourse(data);
      } catch (err) {
        toast.error("Could not load course");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const handleChange = (e) => {
    setCourse({ ...course, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateCourse(id, course);
      toast.success("Course updated successfully!");
      navigate("/admin");
    } catch (err) {
      toast.error("Update failed!");
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6">Edit Course</h2>

      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded shadow">
        <input
          type="text"
          name="title"
          value={course.title}
          onChange={handleChange}
          placeholder="Course Title"
          className="w-full px-4 py-2 border rounded"
        />

        <input
          type="text"
          name="instructor"
          value={course.instructor}
          onChange={handleChange}
          placeholder="Instructor Name"
          className="w-full px-4 py-2 border rounded"
        />

        <input
          type="text"
          name="duration"
          value={course.duration}
          onChange={handleChange}
          placeholder="Duration"
          className="w-full px-4 py-2 border rounded"
        />

        <input
          type="number"
          name="price"
          value={course.price}
          onChange={handleChange}
          placeholder="Price"
          className="w-full px-4 py-2 border rounded"
        />

        <textarea
          name="description"
          value={course.description}
          onChange={handleChange}
          placeholder="Course Description"
          rows="4"
          className="w-full px-4 py-2 border rounded"
        ></textarea>

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
          Update Course
        </button>
      </form>
    </div>
  );
};

export default EditCourse;