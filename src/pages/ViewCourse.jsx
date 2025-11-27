import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getCourseById } from "../api/courseAPI";
import { toast } from "react-toastify";

const ViewCourse = () => {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCourse = async () => {
      try {
        const data = await getCourseById(id);
        setCourse(data);
      } catch (err) {
        toast.error("Failed to load course");
      } finally {
        setLoading(false);
      }
    };
    loadCourse();
  }, [id]);

  if (loading)
    return <p className="text-center mt-10 text-lg font-semibold">Loading...</p>;

  if (!course)
    return (
      <p className="text-center mt-10 text-red-500 font-semibold">
        Course not found!
      </p>
    );

  return (
    <div className="max-w-4xl mx-auto p-6 mt-28 bg-white shadow-lg rounded-xl">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-blue-600">{course.title}</h1>

        <div className="flex gap-4">
          <Link
            to={`/admin/edit/${course.id}`}
            className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
          >
            Edit
          </Link>

          <Link
            to="/admin"
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
          >
            Back
          </Link>
        </div>
      </div>

      {/* Details Section */}
      <div className="space-y-4">
        <p className="text-lg">
          <span className="font-semibold">Instructor: </span>
          {course.instructor}
        </p>

        <p className="text-lg">
          <span className="font-semibold">Duration: </span>
          {course.duration} weeks
        </p>

        <p className="text-lg">
          <span className="font-semibold">Price: </span>
          <span className="text-green-600 font-bold">₹ {course.price}</span>
        </p>

        <p className="text-lg leading-relaxed">
          <span className="font-semibold">Description: </span>
          {course.description}
        </p>
      </div>
    </div>
  );
};

export default ViewCourse;