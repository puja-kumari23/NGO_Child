// src/components/ThankYouWall.jsx
import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import {
  collection,
  query,
  orderBy,
  limit,
  onSnapshot,
} from "firebase/firestore";

export default function ThankYouWall({ limitCount = 8 }) {
  const [donors, setDonors] = useState([]);

  useEffect(() => {
    const q = query(
      collection(db, "donations"),
      orderBy("createdAt", "desc"),
      limit(limitCount)
    );
    const unsub = onSnapshot(
      q,
      (snap) => {
        const list = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        setDonors(list);
      },
      (err) => console.error(err)
    );
    return () => unsub();
  }, [limitCount]);

  return (
    <section className="p-6 max-w-6xl mx-auto">
      <h3 className="text-xl font-semibold mb-4">Recent Donors — Thank you!</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {donors.map((d) => (
          <div
            key={d.id}
            className="bg-white rounded-xl shadow p-4 text-center"
          >
            <div className="text-lg font-semibold text-blue-700">
              {d.name || "Anonymous"}
            </div>
            <div className="text-sm text-gray-500">₹{d.amount}</div>
            {d.campaignTitle && (
              <div className="text-xs text-gray-400">{d.campaignTitle}</div>
            )}
            {d.message && (
              <div className="mt-2 text-sm italic text-gray-600">
                “{d.message}”
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
