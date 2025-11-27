import React from "react";

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-gray-800">
          About <span className="text-blue-600">EduQuest</span>
        </h2>

        <p className="text-center text-gray-600 mt-4 text-lg max-w-3xl mx-auto">
          EduQuest is a modern learning platform designed to help students and professionals
          explore courses, gain real-world skills, and grow their careers with confidence.
        </p>

        <div className="grid md:grid-cols-3 gap-10 mt-12">
          <div className="p-6 shadow-lg rounded-xl bg-blue-50">
            <h3 className="text-xl font-bold text-blue-600">Quality Courses</h3>
            <p className="mt-2 text-gray-600">
              Well-structured, industry-relevant courses crafted by expert instructors.
            </p>
          </div>

          <div className="p-6 shadow-lg rounded-xl bg-purple-50">
            <h3 className="text-xl font-bold text-purple-600">Expert Instructors</h3>
            <p className="mt-2 text-gray-600">
              Learn directly from experienced mentors who guide you step-by-step.
            </p>
          </div>

          <div className="p-6 shadow-lg rounded-xl bg-green-50">
            <h3 className="text-xl font-bold text-green-600">Flexible Learning</h3>
            <p className="mt-2 text-gray-600">
              Study at your own pace anywhere, anytime — on mobile or laptop.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
