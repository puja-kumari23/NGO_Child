// src/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import useAuth from "../hooks/useAuth";
import { db } from "../firebase";
import {
  collection,
  query,
  orderBy,
  limit,
  onSnapshot,
} from "firebase/firestore";

export default function Dashboard() {
  const { user, role, loading } = useAuth();
  const [donations, setDonations] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    if (loading) return;
    if (!user || role !== "admin") return;
    const q = query(
      collection(db, "donations"),
      orderBy("createdAt", "desc"),
      limit(50)
    );
    const unsub = onSnapshot(q, (snap) => {
      const arr = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setDonations(arr);
      const sum = arr.reduce((s, r) => s + (r.amount || 0), 0);
      setTotal(sum);
    });
    return () => unsub();
  }, [user, role, loading]);

  if (loading) return <div>Loading...</div>;
  if (!user || role !== "admin")
    return <div className="p-6">Access denied</div>;

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
      <div className="bg-white rounded-xl p-6 shadow mb-6">
        <h2 className="text-lg">Total Received</h2>
        <div className="text-3xl font-bold text-green-600">₹{total}</div>
      </div>

      <div className="bg-white rounded-xl p-6 shadow">
        <h3 className="font-semibold mb-4">Recent Donations</h3>
        <div className="space-y-3">
          {donations.map((d) => (
            <div
              key={d.id}
              className="flex justify-between items-center border-b pb-2"
            >
              <div>
                <div className="font-semibold">
                  {d.name || d.email || "Anonymous"}
                </div>
                <div className="text-sm text-gray-500">
                  {d.campaignTitle || "General"}
                </div>
              </div>
              <div className="text-right">
                <div className="font-semibold">₹{d.amount}</div>
                <div className="text-xs text-gray-400">
                  {new Date(d.createdAt?.seconds * 1000).toLocaleString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
