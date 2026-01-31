import { useState } from "react";
import { useNavigate } from "react-router-dom";
import UserLoginForm from "../Components/UserLoginForm";
import AdminLoginForm from "../Components/AdminLoginForm";

function Login() {
  const [role, setRole] = useState("user");
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#c9e7e2] via-[#ffd1d1] to-[#a8d6cf] animate-gradient" />

      {/* Floating Blobs */}
      <div className="absolute top-32 left-24 w-72 h-72 bg-[#a8d6cf] rounded-full blur-3xl opacity-60 animate-float" />
      <div className="absolute bottom-32 right-24 w-80 h-80 bg-[#ffbdbd] rounded-full blur-3xl opacity-60 animate-float delay-2000" />

      {/* Header */}
      <div className="absolute top-6 left-6 z-10">
        <button
          onClick={() => navigate(-1)}
          className="px-4 py-2 rounded-full bg-white/80 backdrop-blur font-medium shadow hover:scale-105 transition"
        >
          ← Back
        </button>
      </div>

      <div className="z-10 w-full max-w-md">
        {/* Role Switch */}
        <div className="flex justify-center gap-4 mb-6">
          <button
            onClick={() => setRole("user")}
            className={`px-5 py-2 rounded-full font-semibold transition ${
              role === "user"
                ? "bg-black text-white"
                : "bg-white/80 backdrop-blur"
            }`}
          >
            User Login
          </button>

          <button
            onClick={() => setRole("admin")}
            className={`px-5 py-2 rounded-full font-semibold transition ${
              role === "admin"
                ? "bg-black text-white"
                : "bg-white/80 backdrop-blur"
            }`}
          >
            Admin Login
          </button>
        </div>

        {role === "user" ? <UserLoginForm /> : <AdminLoginForm />}
      </div>

      {/* Animations */}
      <style>{`
        .animate-gradient {
          background-size: 300% 300%;
          animation: gradientMove 16s ease infinite;
        }
        @keyframes gradientMove {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes float {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-50px); }
        }
        .animate-float {
          animation: float 12s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

export default Login;
