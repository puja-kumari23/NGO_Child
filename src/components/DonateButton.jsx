import { useEffect, useState } from "react";

const DonationButton = ({ containerId }) => {
  const [error, setError] = useState(false);

  const FIXED_PAYMENT_BUTTON_ID = "pl_Rg4LazuR9RpOKE"; // Razorpay button ID

  useEffect(() => {
    try {
      const container = document.getElementById(containerId);
      if (!container) {
        setError(true);
        return;
      }

      container.innerHTML = "";

      const form = document.createElement("form");

      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/payment-button.js";
      script.async = true;
      script.setAttribute("data-payment_button_id", FIXED_PAYMENT_BUTTON_ID);

      form.appendChild(script);
      container.appendChild(form);
    } catch (err) {
      console.error("Razorpay Error:", err);
      setError(true);
    }
  }, [containerId]);

  if (error) {
    return (
      <p className="text-red-500 mt-2 text-sm">
        Failed to load Razorpay button.
      </p>
    );
  }

  return <div id={containerId}></div>;
};

export default DonationButton;
