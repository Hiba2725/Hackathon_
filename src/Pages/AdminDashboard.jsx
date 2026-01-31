import { useState } from "react";
import { users as initialUsers } from "../data/users";
import { Trash2 } from "lucide-react";

export default function AdminDashboard() {
  const [users, setUsers] = useState(initialUsers);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const addUser = () => {
    if (!email || !password) return;

    setUsers([
      ...users,
      {
        id: Date.now(),
        role: "user",
        email,
        password,
      },
    ]);

    setEmail("");
    setPassword("");
  };

  const deleteUser = (id) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      {/* Add User Card */}
      <div className="bg-white p-6 rounded-xl shadow mb-8 max-w-md">
        <h2 className="font-semibold mb-4">Add New User</h2>

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-3 px-4 py-2 border rounded-lg"
        />

        <input
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-4 px-4 py-2 border rounded-lg"
        />

        <button
          onClick={addUser}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
        >
          Add User
        </button>
      </div>

      {/* Users List */}
      <div className="bg-white p-6 rounded-xl shadow max-w-md">
        <h2 className="font-semibold mb-4">Users</h2>

        {users.map((u) => (
          <div
            key={u.id}
            className="flex justify-between items-center border-b py-2"
          >
            <span>{u.email}</span>

            {u.role !== "admin" && (
              <button
                onClick={() => deleteUser(u.id)}
                className="text-red-500 hover:text-red-700"
              >
                <Trash2 size={18} />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
