import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getCourses, deleteCourse } from "../api/courseAPI";
import { toast } from "react-toastify";
import {
  AiOutlineEye,
  AiOutlineEdit,
  AiOutlineDelete,
  AiOutlinePlus,
} from "react-icons/ai";

const AdminCourses = () => {
  const [courses, setCourses] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);

  const loadCourses = async () => {
    try {
      setLoading(true);
      const data = await getCourses();
      setCourses(data || []);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load courses");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCourses();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this course?")) return;

    try {
      await deleteCourse(id);
      toast.success("Course deleted");
      setCourses((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      console.error(err);
      toast.error("Delete failed");
    }
  };

  const filtered = courses.filter((course) => {
    const q = query.toLowerCase();
    return (
      course.title.toLowerCase().includes(q) ||
      course.instructor.toLowerCase().includes(q)
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <h2 className="text-3xl font-bold text-gray-800">Manage Courses</h2>

        <div className="flex items-center gap-3">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search courses..."
            className="px-4 py-2 border rounded-lg shadow-sm w-64 focus:outline-none focus:border-blue-600"
          />

          <Link
            to="/admin/add"
            className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2 rounded-lg shadow hover:bg-blue-700 transition"
          >
            <AiOutlinePlus size={20} />
            Add Course
          </Link>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full min-w-[600px]">
          <thead>
            <tr className="bg-gray-100 text-left text-gray-700">
              <th className="px-5 py-3">Title</th>
              <th className="px-5 py-3">Instructor</th>
              <th className="px-5 py-3">Duration</th>
              <th className="px-5 py-3">Price</th>
              <th className="px-5 py-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filtered.length > 0 ? (
              filtered.map((course) => (
                <tr
                  key={course.id}
                  className="border-t hover:bg-gray-50 transition"
                >
                  <td className="px-5 py-3 font-medium">{course.title}</td>
                  <td className="px-5 py-3">{course.instructor}</td>
                  <td className="px-5 py-3">{course.duration} weeks</td>
                  <td className="px-5 py-3 font-semibold text-green-700">
                    ₹{course.price}
                  </td>

                  <td className="px-5 py-3 flex items-center gap-5">
                    {/* VIEW */}
                    <Link
                      to={`/admin/view/${course.id}`}
                      className="text-blue-600 hover:text-blue-800"
                      title="View"
                    >
                      <AiOutlineEye size={22} />
                    </Link>

                    {/* EDIT */}
                    <Link
                      to={`/admin/edit/${course.id}`}
                      className="text-yellow-600 hover:text-yellow-800"
                      title="Edit"
                    >
                      <AiOutlineEdit size={22} />
                    </Link>

                    {/* DELETE */}
                    <button
                      onClick={() => handleDelete(course.id)}
                      className="text-red-600 hover:text-red-800"
                      title="Delete"
                    >
                      <AiOutlineDelete size={22} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="5"
                  className="text-center py-6 italic text-gray-500"
                >
                  No Courses Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminCourses;