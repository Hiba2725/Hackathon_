import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { users } from "../data/users";

function AdminLoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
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
    <form
      onSubmit={handleLogin}
      className="backdrop-blur-xl rounded-3xl px-10 py-12 shadow-2xl border bg-white/80 animate-fadeIn"
    >

      <h2 className="text-3xl font-extrabold mb-6 text-center">
        Admin Login
      </h2>

      {error && (
        <p className="text-red-500 text-sm mb-4 text-center">{error}</p>
      )}

      <input
        type="email"
        placeholder="Admin Email *"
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

      <button className="w-full py-3 rounded-full font-semibold bg-black text-white hover:scale-105 transition">
        Login
      </button>
    </form>
  );
}

export default AdminLoginForm;
