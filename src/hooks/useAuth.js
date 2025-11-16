// src/hooks/useAuth.js
import { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

export default function useAuth() {
  const [user, setUser] = useState(null);      // firebase user
  const [role, setRole] = useState(null);      // "donor" | "admin" | null
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (!u) {
        setRole(null);
        setLoading(false);
        return;
      }
      // read user role from firestore users/{uid}
      try {
        const userDoc = await getDoc(doc(db, "users", u.uid));
        if (userDoc.exists()) setRole(userDoc.data().role || null);
      } catch (e) {
        console.error("reading user role:", e);
      } finally {
        setLoading(false);
      }
    });
    return unsub;
  }, []);

  return { user, role, loading };
}
