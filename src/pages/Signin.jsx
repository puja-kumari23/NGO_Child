import React, { useState } from "react";
import { auth, db, googleProvider } from "../firebase";
import {
  signInWithEmailAndPassword,
  signInWithPopup,
  sendPasswordResetEmail,
} from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { useNavigate, Link } from "react-router-dom";

const Signin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // ------------------ EMAIL SIGNIN ------------------
  // ------------------ EMAIL SIGNIN ------------------
  const handleSignin = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const userCred = await signInWithEmailAndPassword(auth, email, password);

      const docSnap = await getDoc(doc(db, "users", userCred.user.uid));
      const role = docSnap.exists() ? docSnap.data().role : "user";

      // Correct navigation
      if (role === "admin") navigate("/add-campaign");
      else navigate("/campaigns");
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  // ------------------ GOOGLE SIGNIN ------------------
  const handleGoogleSignin = async () => {
    try {
      setLoading(true);
      const result = await signInWithPopup(auth, googleProvider);

      const userDoc = doc(db, "users", result.user.uid);
      const userSnap = await getDoc(userDoc);

      const role = userSnap.exists() ? userSnap.data().role : "user";

      // Correct navigation
      if (role === "admin") navigate("/add-campaign");
      else navigate("/campaigns");
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  // ------------------ FORGOT PASSWORD ------------------
  const handleForgotPassword = async () => {
    if (!email) return alert("Enter your email to reset password");
    try {
      await sendPasswordResetEmail(auth, email);
      alert("Password reset email sent!");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md">
        <h2 className="text-3xl font-bold text-center text-blue-700 mb-6">
          Welcome Back 👋
        </h2>

        <form onSubmit={handleSignin} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email Address"
            className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* Forgot Password */}
          <button
            type="button"
            onClick={handleForgotPassword}
            className="text-sm text-blue-600 text-right hover:underline"
          >
            Forgot Password?
          </button>

          {/* Signin Button */}
          <button
            disabled={loading}
            className="bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        {/* Divider */}
        <div className="mt-6 flex items-center">
          <div className="border-t flex-grow"></div>
          <span className="mx-3 text-gray-500">OR</span>
          <div className="border-t flex-grow"></div>
        </div>

        {/* Google Login */}
        <button
          onClick={handleGoogleSignin}
          disabled={loading}
          className="mt-6 flex items-center justify-center gap-3 border py-3 rounded-lg hover:bg-gray-50 transition"
        >
          <img
            src="../../public/images/google.png"
            className="w-6"
            alt="Google Logo"
          />
          Continue with Google
        </button>

        {/* Signup Link */}
        <p className="text-center text-gray-600 mt-6">
          New here?{" "}
          <Link to="/signup" className="text-blue-600 hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signin;
