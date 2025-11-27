import React from "react";

const PricingSection = () => {
  const plans = [
    {
      name: "Starter",
      price: "Free",
      features: ["Access to basic courses", "Community support", "Limited resources"],
      hot: false,
      gradient: "from-gray-200 to-gray-300",
    },
    {
      name: "Pro",
      price: "$19/mo",
      features: [
        "Access to all courses",
        "Downloadable materials",
        "Monthly live sessions",
        "Certificate of completion",
      ],
      hot: true,
      gradient: "from-blue-500 to-indigo-600",
    },
    {
      name: "Master",
      price: "$49/mo",
      features: [
        "Everything in Pro",
        "1-on-1 mentorship",
        "Exclusive projects",
        "Career guidance",
      ],
      hot: false,
      gradient: "from-purple-500 to-pink-600",
    },
  ];

  return (
    <section id="pricing" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-gray-800">
          Choose Your <span className="text-blue-600">Plan</span>
        </h2>
        <p className="text-center text-gray-600 mt-4 max-w-2xl mx-auto">
          Flexible pricing for every learner. Pick a plan that fits your goals.
        </p>

        <div className="grid md:grid-cols-3 gap-10 mt-12">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-xl shadow-xl p-8 border border-gray-200 
              hover:scale-105 transition-transform duration-300 hover:shadow-2xl`}
            >
              {/* glowing gradient border */}
              <div
                className={`absolute inset-0 rounded-xl bg-gradient-to-br ${plan.gradient} opacity-20 blur-2xl`}
              ></div>

              {/* content */}
              <div className="relative z-10">
                {plan.hot && (
                  <span className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-indigo-600 text-white px-4 py-1 rounded-full shadow-lg text-sm font-semibold">
                    Most Popular
                  </span>
                )}

                <h3 className="text-2xl font-bold text-gray-800 text-center">
                  {plan.name}
                </h3>
                <p className="text-center text-4xl font-extrabold mt-4 text-gray-900">
                  {plan.price}
                </p>

                <ul className="mt-6 space-y-3 text-gray-700">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="text-green-600 text-lg">✔</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full mt-6 py-3 rounded-lg font-bold text-white 
                  bg-gradient-to-br ${plan.gradient} hover:opacity-90 transition`}
                >
                  Get Started
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;