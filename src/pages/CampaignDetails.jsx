import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";

const CampaignDetails = () => {
  const { id } = useParams();
  const [campaign, setCampaign] = useState(null);
  const [amount, setAmount] = useState("");

  useEffect(() => {
    const fetchCampaign = async () => {
      const docRef = doc(db, "campaigns", id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) setCampaign(docSnap.data());
    };
    fetchCampaign();
  }, [id]);

const handleDonate = () => {
  if (!amount || amount <= 0) {
    alert("Enter a valid amount");
    return;
  }

  const options = {
    key: "rzp_test_Rfj51WV77IaZzl",
    amount: amount * 100,
    currency: "INR",
    name: "SmileBridge",
    description: "Donation",

    handler: async function (response) {
      console.log("Payment Success", response);

      const docRef = doc(db, "campaigns", id);
      const newAmount = Number(campaign.raised) + Number(amount);

      await updateDoc(docRef, { raised: newAmount });

      setCampaign({ ...campaign, raised: newAmount });
      setAmount("");

      alert("Payment Successful!");
    },

    prefill: {
      name: "Test User",
      email: "test@example.com",
      contact: "9999999999",
    },

    theme: { color: "#3399cc" },
  };

  const rzp = new window.Razorpay(options);

  rzp.on("payment.failed", function (response) {
    console.error("Payment Failed", response);
    alert("Payment Failed");
  });

  rzp.open();
};


  if (!campaign) return <p>Loading...</p>;

  return (
    <div className="p-6 max-w-2xl mx-auto text-center">
      <img
        src={campaign.imageUrl}
        alt={campaign.title}
        className="rounded-xl mb-4 w-full h-64 object-cover"
      />

      <h1 className="text-3xl font-bold">{campaign.title}</h1>
      <p className="my-3">{campaign.description}</p>

      <p className="text-xl font-semibold">
        Raised: ₹{campaign.raised} / ₹{campaign.goal}
      </p>

      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="Enter amount"
        className="border rounded-lg p-2 mt-3 w-full"
      />

      <button
        onClick={handleDonate}
        className="bg-blue-600 text-white py-2 px-6 mt-3 rounded-lg w-full"
      >
        Donate Now
      </button>
    </div>
  );
};

export default CampaignDetails;
