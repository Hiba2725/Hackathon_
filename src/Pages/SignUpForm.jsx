import { useState } from "react";
import { supabase } from "../supabaseClient";
import { useNavigate } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { FaGithub, FaFacebook } from "react-icons/fa";

function SignUpForm() {
  const [roll, setRoll] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [birth, setBirth] = useState("");
  const [error, setError] = useState("");
  const [show, setShow] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!roll || !email || !password) {
      setError("Please fill all required fields");
      return;
    }

    const { error } = await supabase.from("form").insert([
      {
        roll_number: roll,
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
    <div className="relative min-h-screen flex items-center justify-center font-[Poppins] overflow-hidden bg-gradient-to-br from-green-50 via-white to-blue-50 dark:from-[#0f2027] dark:via-[#203a43] dark:to-[#2c5364] transition-all duration-500">

      {/* Glow Background */}
      <div className="absolute top-30 left-10 w-96 h-96 bg-[#66b032]/30 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#0057a8]/30 rounded-full blur-3xl opacity-50"></div>

      {/* BACK BUTTON */}
      <button
        onClick={() => navigate(-1)}
        className="absolute top-6 left-6 px-4 py-2 rounded-full
        bg-white/80 dark:bg-white/10 backdrop-blur shadow hover:scale-105 transition"
      >
        ← Back
      </button>

      {/* CENTERED CARD */}
      <div className="w-full max-w-lg px-6 py-10">
        <form
          onSubmit={handleSubmit}
          className="w-full px-10 py-10 rounded-3xl
          bg-white/80 dark:bg-white/10 backdrop-blur-xl
          border border-white/40 dark:border-white/20 shadow-2xl flex flex-col items-center mx-auto"
        >
          <h2 className="text-3xl font-extrabold text-center mb-8 text-[#0057a8] dark:text-green-400">
            Student Sign Up
          </h2>

          {error && (
            <p className="text-red-500 text-sm text-center mb-4">{error}</p>
          )}

          {/* ROLL NUMBER */}
          <input
            type="text"
            placeholder="Roll Number *"
            className="input-clean w-full mb-4"
            onChange={(e) => setRoll(e.target.value)}
          />

          {/* EMAIL */}
          <input
            type="email"
            placeholder="Email Address *"
            className="input-clean w-full mb-4"
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* PASSWORD */}
          <div className="relative w-full mb-4">
            <input
              type={show ? "text" : "password"}
              placeholder="Password *"
              className="input-clean pr-14 w-full"
              onChange={(e) => setPassword(e.target.value)}
            />
            <span
              onClick={() => setShow(!show)}
              className="absolute right-5 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500 dark:text-gray-300 text-lg"
            >
              {show ? "🙈" : "👁"}
            </span>
          </div>

          {/* DATE */}
          <input
            type="date"
            className="input-clean w-full mb-6"
            onChange={(e) => setBirth(e.target.value)}
          />

          {/* SIGN UP BUTTON */}
          <button
            type="submit"
            className="w-full py-3 rounded-full font-semibold text-white
            bg-[#66b032] hover:bg-green-700
            shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300 mb-6"
          >
            Sign Up
          </button>

          {/* SOCIAL LOGIN BUTTONS */}
          <div className="flex gap-4 justify-center mb-4">
            <button className="flex items-center gap-2 px-4 py-2 rounded-full border hover:scale-105 transition">
              <FcGoogle className="w-5 h-5" />
              Google
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-full border hover:scale-105 transition">
              <FaGithub className="w-5 h-5" />
              GitHub
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-full border hover:scale-105 transition">
              <FaFacebook className="w-5 h-5" />
              Facebook
            </button>
          </div>

          <p className="text-sm text-center mt-2 text-gray-600 dark:text-gray-300">
            Already have an account?{" "}
            <span
              onClick={() => navigate("/login")}
              className="text-[#0057a8] dark:text-green-400 font-medium underline cursor-pointer"
            >
              Login
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}

export default SignUpForm;
