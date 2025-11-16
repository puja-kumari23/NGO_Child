import React from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle2 } from "lucide-react"; // Beautiful icon

const DonationSuccess = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col justify-center items-center h-[80vh] bg-gradient-to-b from-green-50 to-white text-center px-6">
      {/* ✅ Success Icon */}
      <CheckCircle2 className="text-green-500 w-20 h-20 mb-6 animate-bounce" />

      {/* ✅ Thank You Message */}
      <h1 className="text-3xl md:text-5xl font-bold text-green-700 mb-4">
        Thank You for Your Kindness! 💛
      </h1>
      <p className="text-gray-700 text-lg max-w-2xl mb-8">
        Your donation helps bring smiles and hope to children in need. Together,
        we are creating a brighter tomorrow for everyone. 🌍
      </p>

      {/* ✅ Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={() => navigate("/")}
          className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-full shadow-md transition-transform transform hover:scale-105"
        >
          Go to Home
        </button>
        <button
          onClick={() => navigate("/dashboard")}
          className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-3 px-6 rounded-full shadow-md transition-transform transform hover:scale-105"
        >
          View Dashboard
        </button>
      </div>

      {/* ✅ Decorative note */}
      <p className="text-sm text-gray-500 mt-10 italic">
        A confirmation has been sent to your registered email.
      </p>
    </div>
  );
};

export default DonationSuccess;
