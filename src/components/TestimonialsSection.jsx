import React from "react";

const TestimonialsSection = () => {
  const reviews = [
    {
      name: "Priya Sharma",
      review:
        "EduQuest helped me learn full-stack development from scratch. The mentors are amazing!",
      img: "https://i.pravatar.cc/150?img=47",
      rating: 5,
    },
    {
      name: "Kiran Reddy",
      review:
        "Loved the UI/UX design course! Very practical and easy to understand. Highly recommended.",
      img: "https://i.pravatar.cc/150?img=52",
      rating: 5,
    },
    {
      name: "Sneha Patil",
      review:
        "The course quality is top-notch and the projects helped me build a strong portfolio.",
      img: "https://i.pravatar.cc/150?img=33",
      rating: 4,
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-gray-800">
          What Our <span className="text-blue-600">Students Say</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-10 mt-14">
          {reviews.map((item, index) => (
            <div
              key={index}
              className="bg-gray-50 shadow-xl p-8 rounded-xl hover:scale-105 transition-all duration-300"
            >
              <div className="flex justify-center">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-20 h-20 rounded-full border-4 border-blue-500"
                />
              </div>

              <h3 className="text-xl font-bold text-center mt-4">{item.name}</h3>

              <p className="text-gray-600 text-center mt-3">{item.review}</p>

              <div className="flex justify-center mt-4">
                {"⭐".repeat(item.rating)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;