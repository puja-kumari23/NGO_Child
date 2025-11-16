import React, { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import DonationButton from "../components/DonateButton";

const Campaigns = () => {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch campaigns from Firestore
  useEffect(() => {
    const fetchCampaigns = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "campaigns"));
        const campaignsData = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setCampaigns(campaignsData);
      } catch (error) {
        console.error("Error fetching campaigns:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCampaigns();
  }, []);

  if (loading)
    return <div className="text-center mt-10">Loading campaigns...</div>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-center text-blue-600">
        Active Campaigns
      </h1>

      {campaigns.length === 0 ? (
        <p className="text-center text-gray-500">No campaigns found 😢</p>
      ) : (
        <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6">
          {campaigns.map((campaign) => (
            <div
              key={campaign.id}
              className="bg-white shadow-lg rounded-2xl p-4 hover:shadow-2xl transition-all"
            >
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                {campaign.title}
              </h2>

              <p className="text-gray-600 mb-4">{campaign.description}</p>

              <div className="flex justify-between items-center">
                <p className="text-sm text-gray-500">Goal: ₹{campaign.goal}</p>
                <p className="text-sm text-green-600 font-semibold">
                  Raised: ₹{campaign.raised}
                </p>
              </div>

              {/* Razorpay Button directly inside card */}
              <div className="mt-4">
                <DonationButton containerId={`rzp-btn-${campaign.id}`} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Campaigns;
