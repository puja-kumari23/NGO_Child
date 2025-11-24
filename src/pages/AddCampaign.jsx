import React, { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase";

const AddCampaign = () => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    goal: "",
    imageUrl: "", // User will paste URL manually
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await addDoc(collection(db, "campaigns"), {
        ...formData,
        goal: Number(formData.goal),
        raised: 0,
        createdAt: new Date(),
      });

      alert("Campaign Added Successfully!");
      setFormData({ title: "", description: "", goal: "", imageUrl: "" });
    } catch (error) {
      console.error("Error adding campaign:", error);
      alert("Something went wrong!");
    }

    setLoading(false);
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <div className="bg-white shadow-lg rounded-xl p-6 border border-gray-200">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">
          Create a New Campaign
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title */}
          <div>
            <label className="block mb-1 font-semibold">Campaign Title</label>
            <input
              type="text"
              placeholder="Enter campaign title"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              className="border p-3 w-full rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block mb-1 font-semibold">Description</label>
            <textarea
              placeholder="Describe the campaign"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              className="border p-3 w-full rounded-lg h-32 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

          {/* Goal */}
          <div>
            <label className="block mb-1 font-semibold">Goal Amount (₹)</label>
            <input
              type="number"
              placeholder="Enter goal"
              value={formData.goal}
              onChange={(e) =>
                setFormData({ ...formData, goal: e.target.value })
              }
              className="border p-3 w-full rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

          {/* Image URL Only */}
          <div>
            <label className="block mb-1 font-semibold">
              Image URL (Optional)
            </label>
            <input
              type="text"
              placeholder="Paste uploaded image URL"
              value={formData.imageUrl}
              onChange={(e) =>
                setFormData({ ...formData, imageUrl: e.target.value })
              }
              className="border p-3 w-full rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <p className="text-xs text-gray-500 mt-1">
              Upload your image anywhere (ImgBB, Cloudinary) and paste the URL.
            </p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white w-full py-3 rounded-lg text-lg font-semibold transition-all"
          >
            {loading ? "Adding..." : "Add Campaign"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddCampaign;
