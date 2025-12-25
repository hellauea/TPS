import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function OTPVerify() {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const verifyOtp = () => {
    if (otp !== "123456") {
      setError("Invalid OTP");
      return;
    }

    // ✅ OTP SUCCESS
    navigate("/select-school");
  };

  return (
    <div className="p-6 max-w-sm mx-auto">
      <h2 className="text-xl font-semibold mb-4">
        Verify OTP
      </h2>

      <input
        className="border p-2 w-full mb-3"
        placeholder="Enter OTP"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
      />

      <button
        className="bg-black text-white px-4 py-2 w-full"
        onClick={verifyOtp}
      >
        Verify
      </button>

      {error && (
        <p className="text-red-500 text-sm mt-2">
          {error}
        </p>
      )}
    </div>
  );
}
