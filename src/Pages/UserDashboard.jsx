import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

function UserDashboard() {
  const navigate = useNavigate();
  const user = { name: "John Doe" };

  // Placeholder states for modules
  const [lostFound, setLostFound] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [volunteers, setVolunteers] = useState([]);

  useEffect(() => {
    const savedLostFound = JSON.parse(localStorage.getItem("lostFound")) || [];
    const savedComplaints = JSON.parse(localStorage.getItem("complaints")) || [];
    const savedVolunteers = JSON.parse(localStorage.getItem("volunteers")) || [];
    setLostFound(savedLostFound);
    setComplaints(savedComplaints);
    setVolunteers(savedVolunteers);
  }, []);

  const handleLogout = () => {
    Swal.fire({
      title: "Logout?",
      text: "Are you sure you want to logout?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#a8d6cf",
    }).then((res) => {
      if (res.isConfirmed) navigate("/login");
    });
  };

  return (
    <div className="relative min-h-screen flex flex-col font-[Poppins] overflow-hidden bg-gradient-to-br from-green-50 via-white to-blue-50 dark:from-[#0f2027] dark:via-[#203a43] dark:to-[#2c5364] transition-all duration-500">

      {/* Glow Background */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-[#66b032]/30 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#0057a8]/30 rounded-full blur-3xl opacity-50"></div>

      {/* HEADER */}
      <header className="flex justify-between items-center px-6 py-4 z-10">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="px-4 py-2 rounded-full bg-white/80 backdrop-blur shadow hover:scale-105 transition"
          >
            ← Back
          </button>
          <h2 className="text-2xl font-bold text-[#0057a8] dark:text-green-400">
            Dashboard
          </h2>
        </div>
        <div className="flex gap-4">
          <button
            onClick={() => navigate("/edit-profile")}
            className="px-4 py-2 rounded-full bg-white/80 backdrop-blur shadow hover:scale-105 transition"
          >
            Edit Profile
          </button>
          <button
            onClick={handleLogout}
            className="px-4 py-2 rounded-full bg-red-500 text-white shadow hover:scale-105 transition"
          >
            Logout
          </button>
        </div>
      </header>

      {/* WELCOME */}
      <div className="text-center mt-6 mb-6 z-10">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-2">
          Hi, {user.name} 👋
        </h2>
        <p className="text-gray-600">Manage Lost & Found, Complaints & Volunteers</p>
      </div>

      {/* SUMMARY COUNTERS */}
      <div className="flex gap-6 justify-center mb-8 z-10 flex-wrap">
        <div className="bg-gradient-to-r from-green-400 to-green-600 px-4 py-2 rounded-xl text-white font-semibold cursor-pointer" onClick={() => navigate("/lostfound-dashboard")}>
          Lost & Found: {lostFound.length}
        </div>
        <div className="bg-gradient-to-r from-blue-400 to-blue-600 px-4 py-2 rounded-xl text-white font-semibold">
          Complaints: {complaints.length}
        </div>
        <div className="bg-gradient-to-r from-purple-400 to-purple-600 px-4 py-2 rounded-xl text-white font-semibold">
          Volunteers: {volunteers.length}
        </div>
      </div>

      {/* DASHBOARD MODULES */}
      <main className="flex flex-col gap-8 px-6 md:px-12 z-10">

        {/* Lost & Found */}
        <section className="bg-white/90 dark:bg-white/10 backdrop-blur-xl rounded-3xl p-6 shadow-lg">
          <h3 className="text-2xl font-bold mb-4 border-b-2 border-blue-400 inline-block pb-1">
            Lost & Found
          </h3>
          {lostFound.length === 0 ? (
            <p className="text-gray-500">No items posted yet.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {lostFound.map((item) => (
                <div key={item.id} className="flex flex-col justify-between p-4 rounded-2xl bg-white/60 dark:bg-white/20 shadow-md hover:scale-105 transition-all duration-300">
                  <div>
                    <p className="font-semibold text-lg">{item.title}</p>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <span className={`px-3 py-1 rounded-full text-white text-sm ${item.status === "Found" ? "bg-gradient-to-r from-green-400 to-green-600" : "bg-gradient-to-r from-yellow-400 to-yellow-600"}`}>
                      {item.status || "Pending"}
                    </span>
                    <button
                      className="text-blue-600 hover:underline text-sm"
                      onClick={() => navigate("/lostfound-dashboard")}
                    >
                      View
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Complaints */}
        <section className="bg-white/90 dark:bg-white/10 backdrop-blur-xl rounded-3xl p-6 shadow-lg">
          <h3 className="text-2xl font-bold mb-4 border-b-2 border-blue-400 inline-block pb-1">
            Complaints
          </h3>
          {complaints.length === 0 ? (
            <p className="text-gray-500">No complaints submitted.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {complaints.map((c) => (
                <div key={c.id} className="flex flex-col justify-between p-4 rounded-2xl bg-white/60 dark:bg-white/20 shadow-md hover:scale-105 transition-all duration-300">
                  <div>
                    <p className="font-semibold">{c.category}</p>
                    <p className="text-sm text-gray-600">{c.description}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-white text-sm ${
                    c.status === "Resolved" ? "bg-gradient-to-r from-green-400 to-green-600" :
                    c.status === "In Progress" ? "bg-gradient-to-r from-yellow-400 to-yellow-600" :
                    "bg-gray-400"
                  }`}>
                    {c.status || "Submitted"}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Volunteers */}
        <section className="bg-white/90 dark:bg-white/10 backdrop-blur-xl rounded-3xl p-6 shadow-lg">
          <h3 className="text-2xl font-bold mb-4 border-b-2 border-blue-400 inline-block pb-1">
            Volunteers
          </h3>
          {volunteers.length === 0 ? (
            <p className="text-gray-500">No volunteers registered.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {volunteers.map((v) => (
                <div key={v.id} className="flex flex-col justify-between p-4 rounded-2xl bg-white/60 dark:bg-white/20 shadow-md hover:scale-105 transition-all duration-300">
                  <div>
                    <p className="font-semibold">{v.name}</p>
                    <p className="text-sm text-gray-600">{v.event}</p>
                  </div>
                  <span className="px-3 py-1 rounded-full text-white text-sm bg-gradient-to-r from-blue-400 to-blue-600">
                    {v.availability || "Available"}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>

      </main>

      {/* FOOTER */}
      <footer className="mt-auto py-6 text-center text-gray-600 dark:text-gray-300">
        © 2026 YourAppName. All rights reserved.
      </footer>

    </div>
  );
}

export default UserDashboard;
