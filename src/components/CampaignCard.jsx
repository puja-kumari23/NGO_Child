import React from "react";
import { Link } from "react-router-dom";

const CampaignCard = ({ id, title, description, goal, raised, imageUrl }) => {
  const progress = Math.min((raised / goal) * 100, 100);

  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-transform transform hover:-translate-y-2 overflow-hidden border border-gray-100">
      <img src={imageUrl} alt={title} className="h-56 w-full object-cover" />

      <div className="p-5 flex flex-col justify-between h-full">
        <h2 className="text-2xl font-semibold text-gray-800 mb-2 line-clamp-1">
          {title}
        </h2>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{description}</p>

        <div className="mb-3">
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div
              className="bg-gradient-to-r from-green-400 to-emerald-600 h-3 rounded-full"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <div className="flex justify-between mt-2 text-sm text-gray-700">
            <p>
              <span className="font-semibold text-green-700">₹{raised}</span>{" "}
              raised
            </p>
            <p>of ₹{goal}</p>
          </div>
        </div>

        <Link to={`/campaign/${id}`}>
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition">
            View Details
          </button>
        </Link>
      </div>
    </div>
  );
};

export default CampaignCard;
