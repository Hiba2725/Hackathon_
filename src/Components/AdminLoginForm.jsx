import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { users } from "../data/users";

function AdminLoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [show, setShow] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const admin = users.find(
      (u) =>
        u.email === email.trim().toLowerCase() &&
        u.password === password.trim() &&
        u.role === "admin"
    );

    if (!admin) {
      setError("Invalid admin credentials");
      return;
    }

    navigate("/admin-dashboard");
  };

  return (
    <form className="w-full max-w-lg px-10 py-10 rounded-3xl bg-white/80 dark:bg-white/10 backdrop-blur-xl border border-white/40 dark:border-white/20 shadow-2xl flex flex-col items-center" onSubmit={handleLogin}>
      <h2 className="text-3xl font-extrabold text-center mb-8 text-[#0057a8] dark:text-green-400">
        Admin Login
      </h2>

      {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}

      <input
        type="email"
        placeholder="Admin Email *"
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
        className="w-full py-3 rounded-full font-semibold text-white bg-black hover:scale-105 shadow-md hover:shadow-xl transition-all duration-300"
      >
        Login
      </button>
    </form>
  );
}

export default AdminLoginForm;
