import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient";

function UserLoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    const { data, error } = await supabase
      .from("form")
      .select("*")
      .eq("user_email", email.trim().toLowerCase())
      .eq("user_password", password.trim())
      .single();

    if (error || !data) {
      setError("Invalid email or password");
      return;
    }

    navigate("/user-dashboard");
  };

  return (
    <form
      onSubmit={handleLogin}
      className="backdrop-blur-xl rounded-3xl px-10 py-12 shadow-2xl border animate-fadeIn bg-white/80"
    >

      <h2 className="text-3xl font-extrabold mb-6 text-center">
        User Login
      </h2>

      {error && (
        <p className="text-red-500 text-sm mb-4 text-center">{error}</p>
      )}

      <input
        type="email"
        placeholder="Email *"
        className="w-full border px-4 py-3 mb-4 rounded-xl"
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Password *"
        className="w-full border px-4 py-3 mb-6 rounded-xl"
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <button className="w-full py-3 rounded-full font-semibold bg-[#a8d6cf] hover:scale-105 transition">
        Login
      </button>

      {/* Signup link */}
      <p className="text-sm text-center mt-5">
        Create your account?{" "}
        <span
          className="font-medium underline cursor-pointer"
          onClick={() => navigate("/signup")}
        >
          Sign Up
        </span>
      </p>
    </form>
  );
}

export default UserLoginForm;
