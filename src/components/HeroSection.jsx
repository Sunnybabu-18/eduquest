import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-32"
    >
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h1 className="text-5xl font-extrabold leading-tight">
          Explore, Learn & Thrive with EduQuest
        </h1>

        <p className="mt-6 text-lg text-gray-200 max-w-3xl mx-auto">
          Unlock your potential with high-quality courses taught by industry experts. 
          Learn at your own pace and master the skills you need.
        </p>

        {/* UPDATED NAVIGATION BUTTON */}
       <a
  href="#courses"
  className="mt-8 inline-block bg-white text-blue-700 px-8 py-3 rounded-lg shadow-lg font-semibold text-lg hover:bg-gray-200 transition"
>
  Explore Courses
</a>
      </div>
    </section>
  );
};

export default HeroSection;