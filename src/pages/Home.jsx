import React from "react";
import { useNavigate } from "react-router-dom";
import ImageSlider from "../components/ImageSlider";

const Home = () => {
  const navigate = useNavigate();

  // 🔥 Donate button logic
  const handleDonate = () => {
    const user = localStorage.getItem("user");

    if (!user) {
      navigate("/signin"); // force login
      return;
    }

    // If logged in → go to campaigns or payment
    navigate("/campaigns");
  };

  return (
    <div className="bg-gray-50 text-gray-800">
      {/* Hero Slider Section */}
      <ImageSlider handleDonate={handleDonate} />

      {/* Welcome Section */}
      <section className="text-center py-16 px-6 md:px-20 bg-white shadow-inner">
        <h1 className="text-4xl md:text-5xl font-extrabold text-blue-700 mb-6">
          Welcome to <span className="text-yellow-500">SmileBridge</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
          Together, we can build a world where compassion meets action. Join our
          mission to support education, nutrition, and empowerment for
          underprivileged communities — one smile at a time.
        </p>
        <button
          onClick={handleDonate}
          className="mt-10 bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-3 px-10 rounded-full text-lg shadow-lg transition-transform transform hover:scale-105"
        >
          Explore Campaigns
        </button>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-gradient-to-b from-blue-50 to-white text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-blue-700 mb-10">
          Our Mission
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto px-6">
          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all">
            <img
              src="/images/online-student.gif"
              alt="Education"
              className="w-20 mx-auto mb-6"
            />
            <h3 className="text-xl font-semibold text-blue-600 mb-3">
              Education
            </h3>
            <p className="text-gray-600">
              Helping children gain access to education and opportunities for a
              brighter future.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all">
            <img
              src="/images/charity.gif"
              alt="Nutrition"
              className="w-20 mx-auto mb-6"
            />
            <h3 className="text-xl font-semibold text-blue-600 mb-3">
              Nutrition
            </h3>
            <p className="text-gray-600">
              Fighting hunger by providing nutritious meals to children and
              families in need.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all">
            <img
              src="/images/motivation.gif"
              alt="Empowerment"
              className="w-20 mx-auto mb-6"
            />
            <h3 className="text-xl font-semibold text-blue-600 mb-3">
              Empowerment
            </h3>
            <p className="text-gray-600">
              Empowering communities through skills, awareness, and sustainable
              development.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="bg-blue-700 text-white text-center py-16 px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Be the Reason Someone Smiles Today
        </h2>
        <p className="text-lg text-blue-100 max-w-3xl mx-auto mb-10">
          Your small contribution can make a big difference. Join our community
          of changemakers who believe in hope and humanity.
        </p>
        <button
          onClick={handleDonate}
          className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-3 px-10 rounded-full text-lg shadow-lg transition-transform transform hover:scale-105"
        >
          Donate Now
        </button>
      </section>
    </div>
  );
};

export default Home;
