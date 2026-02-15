import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient";

function UserLoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [show, setShow] = useState(false);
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
    <form className="w-full max-w-lg px-10 py-10 rounded-3xl bg-white/80 dark:bg-white/10 backdrop-blur-xl border border-white/40 dark:border-white/20 shadow-2xl flex flex-col items-center" onSubmit={handleLogin}>
      <h2 className="text-3xl font-extrabold text-center mb-8 text-[#0057a8] dark:text-green-400">
        User Login
      </h2>

      {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}

      <input
        type="email"
        placeholder="Email *"
        className="input-clean w-full mb-4"
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <div className="relative w-full mb-6">
        <input
          type={show ? "text" : "password"}
          placeholder="Password *"
          className="input-clean pr-14 w-full"
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <span
          onClick={() => setShow(!show)}
          className="absolute right-5 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500 dark:text-gray-300 text-lg"
        >
          {show ? "🙈" : "👁"}
        </span>
      </div>

      <button
        type="submit"
        className="w-full py-3 rounded-full font-semibold text-white bg-[#66b032] hover:bg-green-700 shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300"
      >
        Login
      </button>

      <p className="text-sm text-center mt-6 text-gray-600 dark:text-gray-300">
        Don't have an account?{" "}
        <span onClick={() => navigate("/signup")} className="text-[#0057a8] dark:text-green-400 font-medium underline cursor-pointer">
          Sign Up
        </span>
      </p>
    </form>
  );
}

export default UserLoginForm;
