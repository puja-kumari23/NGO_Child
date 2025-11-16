import React from "react";

const Footer = () => {
  return (
    <footer className="w-full bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-gray-300 text-center py-6 mt-auto shadow-inner">
      <p className="text-sm md:text-base tracking-wide">
        © {new Date().getFullYear()}{" "}
        <span className="text-yellow-400 font-semibold">SmileBridge</span> —
        Bridging Smiles for a Better Future
      </p>
    </footer>
  );
};

export default Footer;
