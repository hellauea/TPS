import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

export default function Login() {
  const [phone, setPhone] = useState("");
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const role = searchParams.get("role") ?? "parent";

  const sendOtp = () => {
    // 🔒 FAKE OTP FLOW (NO FIREBASE CALL)
    sessionStorage.setItem("fakePhone", phone);
    sessionStorage.setItem("selectedRole", role);

    navigate("/verify");
  };

  return (
    <div className="p-6 max-w-sm mx-auto">
      <h2 className="text-xl font-semibold mb-4">
        Login as {role.toUpperCase()}
      </h2>

      <input
        className="border p-2 w-full mb-3"
        placeholder="+91XXXXXXXXXX"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <button
        className="bg-black text-white px-4 py-2 w-full"
        onClick={sendOtp}
      >
        Send OTP
      </button>

      <p className="text-sm text-gray-500 mt-3">
        (Use OTP: <b>123456</b>)
      </p>
    </div>
  );
}
