import { useState } from "react"; 
import { useNavigate } from "react-router-dom";
import UserLoginForm from "../Components/UserLoginForm";
import AdminLoginForm from "../Components/AdminLoginForm";

function Login() {
  const [role, setRole] = useState("user");
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen flex items-center justify-center font-[Poppins] overflow-hidden bg-gradient-to-br from-green-50 via-white to-blue-50 dark:from-[#0f2027] dark:via-[#203a43] dark:to-[#2c5364] transition-all duration-500">

      {/* Glow Background */}
      <div className="absolute top-30 left-10 w-96 h-96 bg-[#66b032]/30 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#0057a8]/30 rounded-full blur-3xl opacity-50"></div>

      {/* Back Button */}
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
              role === "user" ? "bg-black text-white" : "bg-white/80 backdrop-blur"
            }`}
          >
            User Login
          </button>

          <button
            onClick={() => setRole("admin")}
            className={`px-5 py-2 rounded-full font-semibold transition ${
              role === "admin" ? "bg-black text-white" : "bg-white/80 backdrop-blur"
            }`}
          >
            Admin Login
          </button>
        </div>

        {/* Show User or Admin Form */}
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
