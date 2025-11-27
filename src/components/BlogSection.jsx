import React from "react";

const BlogSection = () => {
  const blogs = [
    {
      title: "Top 10 Tips to Learn Programming Faster",
      desc: "Boost your coding journey with these essential tips every beginner must know.",
      img: "https://images.unsplash.com/photo-1526378722484-d594a6201e6c?auto=format&fit=crop&w=800&q=60",
    },
    {
      title: "How to Build a Modern UI with React + Tailwind",
      desc: "A complete beginner-friendly guide to creating beautiful responsive UIs.",
      img: "https://images.unsplash.com/photo-1551033406-611cf9a28f67?auto=format&fit=crop&w=800&q=60",
    },
    {
      title: "Why Upskilling is Important in 2025",
      desc: "The future is skill-based. Learn why upgrading your skills is essential.",
      img: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=60",
    },
  ];

  return (
    <section id="blog" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-gray-800">
          Latest <span className="text-blue-600">Blog Posts</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-10 mt-14">
          {blogs.map((post, index) => (
            <div
              key={index}
              className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <img src={post.img} alt={post.title} className="h-48 w-full object-cover" />

              <div className="p-6">
                <h3 className="text-2xl font-semibold text-gray-800">{post.title}</h3>
                <p className="text-gray-600 mt-3">{post.desc}</p>

                <button className="mt-4 text-blue-600 font-semibold hover:underline">
                  Read More →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;