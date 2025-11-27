import { useEffect, useState } from "react";
import { getCourses } from "../api/courseAPI";

const CoursesSection = () => {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      const data = await getCourses();
      setCourses(data);
    };
    loadData();
  }, []);

  return (
    <section id="courses" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-gray-800">
          Our <span className="text-blue-600">Courses</span>
        </h2>

        <p className="text-center text-gray-600 mt-4 text-lg max-w-3xl mx-auto">
          Explore our curated list of high-quality courses designed to help you grow.
        </p>

        <div className="grid md:grid-cols-3 gap-10 mt-12">
          {courses.map((course) => (
            <div
              key={course.id}
              className="p-6 shadow-lg rounded-xl transition transform hover:-translate-y-2 hover:shadow-2xl cursor-pointer bg-white"
            >
              <h3 className="text-xl font-bold text-blue-600">
                {course.title}
              </h3>

              <p className="mt-2 text-gray-700">
                <strong>Instructor:</strong> {course.instructor}
              </p>

              <p className="mt-1 text-gray-700">
                <strong>Duration:</strong> {course.duration}
              </p>

              <p className="mt-1 text-gray-700">
                <strong>Price:</strong> ₹{course.price}
              </p>

              <p className="mt-3 text-gray-600">{course.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoursesSection;