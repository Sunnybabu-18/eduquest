import React from "react";

const TeamSection = () => {
  const team = [
    {
      name: "SUNNY BABU",
      role: "Web Development Mentor",
      img: "https://fresh-amber-ibbvpdwt7c-c2pi91tpi5.edgeone.dev/IMG_20251125_150257.jpg",
    },
    {
      name: "PRAKASH RAJ",
      role: "Python Instructor",
      img: "https://outstanding-crimson-v9xboru2ca-loaj9urll5.edgeone.dev/IMG_20251125_153155.jpg",
    },
    {
      name: "HEMANTH",
      role: "UI/UX Designer",
      img: "https://eastern-maroon-xvzcnlvv5l-f4iw7grw5s.edgeone.dev/Screenshot_20251125_153017_Gallery.jpg",
    },
    {
      name: "HASHWITH",
      role: "Frontend Engineer",
      img: "https://empty-cyan-zmaypi6nhk-b1qvk7gmei.edgeone.dev/13ba3a7a-74ef-4979-8792-5e2f77c07b4e.jpeg",
    },
  ];

  return (
    <section id="team" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-gray-800">
          Meet Our <span className="text-blue-600">Experts</span>
        </h2>

        <p className="text-center text-gray-600 mt-4 text-lg max-w-3xl mx-auto">
          Learn from the best industry experts who guide you throughout your journey.
        </p>

        <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-10 mt-12">
          {team.map((member, index) => (
            <div
              key={index}
              className="bg-gray-50 shadow-lg p-6 rounded-xl text-center hover:shadow-2xl transition"
            >
              <img
                src={member.img}
                alt={member.name}
                className="w-32 h-32 rounded-full mx-auto"
              />
              <h3 className="text-xl font-bold mt-4 text-gray-800">
                {member.name}
              </h3>
              <p className="text-gray-600 mt-2">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;