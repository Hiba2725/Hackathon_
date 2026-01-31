import { useState } from "react";
import { supabase } from "../supabaseClient";
import { useNavigate } from "react-router-dom";

function SignUpForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [birth, setBirth] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !email || !password) {
      setError("Please fill in all required fields.");
      return;
    }

    const { error } = await supabase.from("form").insert([
      {
        user_name: name,
        user_email: email,
        user_password: password,
        user_birth: birth || null,
      },
    ]);

    if (error) {
      setError(error.message);
      return;
    }

    navigate("/login");
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden font-[Poppins]">
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#c9e7e2] via-[#ffd1d1] to-[#a8d6cf] animate-gradient" />

      {/* Blobs */}
      <div className="absolute top-32 left-24 w-72 h-72 bg-[#a8d6cf] rounded-full blur-3xl opacity-60 animate-float" />
      <div className="absolute bottom-32 right-24 w-80 h-80 bg-[#ffbdbd] rounded-full blur-3xl opacity-60 animate-float delay-2000" />

      {/* Back */}
      <div className="absolute top-6 left-6 z-10">
        <button
          onClick={() => navigate(-1)}
          className="px-4 py-2 rounded-full bg-white/80 backdrop-blur shadow font-medium hover:scale-105 transition"
        >
          ← Back
        </button>
      </div>

      {/* Glass Card */}
      <form
        onSubmit={handleSubmit}
        className="z-10 backdrop-blur-xl rounded-3xl w-full max-w-lg px-12 py-10 shadow-2xl border bg-white/80 animate-fadeIn"
      >
        <h2 className="text-3xl font-extrabold mb-6 text-center tracking-tight">
          Create Account
        </h2>

        {error && (
          <p className="text-red-500 text-sm mb-4 text-center">{error}</p>
        )}

        <input
          type="text"
          placeholder="Full Name *"
          className="w-full border px-5 py-3 mb-4 rounded-2xl text-base focus:outline-none focus:ring-2 focus:ring-[#a8d6cf]"
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email Address *"
          className="w-full border px-5 py-3 mb-4 rounded-2xl text-base focus:outline-none focus:ring-2 focus:ring-[#a8d6cf]"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password *"
          className="w-full border px-5 py-3 mb-4 rounded-2xl text-base focus:outline-none focus:ring-2 focus:ring-[#a8d6cf]"
          onChange={(e) => setPassword(e.target.value)}
        />

        <input
          type="date"
          className="w-full border px-5 py-3 mb-5 rounded-2xl text-base focus:outline-none focus:ring-2 focus:ring-[#a8d6cf]"
          onChange={(e) => setBirth(e.target.value)}
        />

        <button
          type="submit"
          className="w-full py-3 rounded-full font-semibold text-base shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300 bg-[#a8d6cf]"
        >
          Sign Up
        </button>

        <p className="text-sm text-center mt-5 text-gray-600">
          Already have an account?{" "}
          <span
            className="font-medium underline cursor-pointer"
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>
      </form>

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
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 1s ease-out forwards;
        }
      `}</style>
    </div>
  );
}

export default SignUpForm;
