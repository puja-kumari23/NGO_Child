import React from "react";

const About = () => (
  <div className="bg-gray-50">
    {/* Hero Section */}
    <div className="relative w-full h-[60vh]">
      <img
        src="/images/thiago-patriota-FpdoHOjzaOM-unsplash.jpg" // <--- Replace with your image
        alt="About SmileBridge"
        className="w-full h-full object-cover rounded-b-3xl"
      />
      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white drop-shadow-lg">
          About SmileBridge
        </h1>
      </div>
    </div>

    {/* Content Section */}
    <div className="max-w-5xl mx-auto py-16 px-6 text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-blue-700 mb-6">
        Who We Are ?
      </h2>

      <p className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-3xl mx-auto mb-10">
        SmileBridge is a dedicated child-welfare NGO working to uplift
        underprivileged children through **education, nutrition, healthcare, and
        emotional support**. Our mission is to build a future where every child
        receives the opportunities they deserve — regardless of their
        background.
      </p>

      {/* Stats / Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
        <div className="bg-white p-8 shadow-lg rounded-2xl hover:shadow-2xl transition-all">
          <h3 className="text-3xl font-bold text-blue-600">5000+</h3>
          <p className="text-gray-600 mt-2">Children Educated</p>
        </div>

        <div className="bg-white p-8 shadow-lg rounded-2xl hover:shadow-2xl transition-all">
          <h3 className="text-3xl font-bold text-blue-600">10,000+</h3>
          <p className="text-gray-600 mt-2">Meals Served</p>
        </div>

        <div className="bg-white p-8 shadow-lg rounded-2xl hover:shadow-2xl transition-all">
          <h3 className="text-3xl font-bold text-blue-600">100+</h3>
          <p className="text-gray-600 mt-2">Campaigns Completed</p>
        </div>
      </div>

      {/* Mission Section */}
      <div className="mt-16">
        <h2 className="text-3xl md:text-4xl font-bold text-blue-700 mb-6">
          Our Mission
        </h2>
        <p className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-3xl mx-auto">
          We aim to transform lives by connecting kind-hearted donors with
          children in need. Through transparency, compassion, and the power of
          crowdfunding, SmileBridge works tirelessly to ensure every child gets
          access to education, food, safety, and love.
        </p>
      </div>
    </div>
  </div>
);

export default About;
