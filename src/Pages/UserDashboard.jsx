import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import Template1 from "../Components/Templates/Template1";
import Template2 from "../Components/Templates/Template2";
import Template3 from "../Components/Templates/Template3";
import Template4 from "../Components/Templates/Template4";
import Template5 from "../Components/Templates/Template5";

function UserDashboard() {
  const navigate = useNavigate();
  const user = { name: "John Doe" };

  const [resumes, setResumes] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  /* LOAD RESUMES FROM LOCAL STORAGE */
  useEffect(() => {
    const savedResumes =
      JSON.parse(localStorage.getItem("resumes")) || [];
    setResumes(savedResumes);
  }, []);

  const templates = [
    { id: 1, name: "Modern Minimal", component: Template1 },
    { id: 2, name: "Clean Professional", component: Template2 },
    { id: 3, name: "Gradient Style", component: Template3 },
    { id: 4, name: "Dark Elegant", component: Template4 },
    { id: 5, name: "Classic Yellow", component: Template5 },
  ];

  const filteredTemplates = templates.filter((t) =>
    t.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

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

  /* DELETE  UPDATE LOCAL STORAGE */
  const handleDelete = (id) => {
    Swal.fire({
      title: "Delete Resume?",
      text: "This action cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ff6b6b",
    }).then((res) => {
      if (res.isConfirmed) {
        const updatedResumes = resumes.filter((r) => r.id !== id);
        setResumes(updatedResumes);
        localStorage.setItem(
          "resumes",
          JSON.stringify(updatedResumes)
        );

        Swal.fire("Deleted!", "Resume removed successfully.", "success");
      }
    });
  };

  return (
    <div className="relative min-h-screen font-[Poppins] px-6 py-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#c9e7e2] via-[#ffd1d1] to-[#a8d6cf] animate-gradient" />

      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <button
          onClick={() => navigate(-1)}
          className="px-5 py-2 rounded-full bg-white/80 backdrop-blur shadow hover:scale-105 transition"
        >
          ← Back
        </button>

        <div className="flex gap-4">
          <button
            onClick={() => navigate("/edit-profile")}
            className="px-5 py-2 rounded-full bg-white/80 backdrop-blur shadow hover:scale-105 transition"
          >
            Edit Profile
          </button>

          <button
            onClick={handleLogout}
            className="px-5 py-2 rounded-full bg-red-500 text-white shadow hover:scale-105 transition"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Welcome */}
      <div className="text-center mb-10">
        <h2 className="text-4xl font-extrabold mb-2">
          Hi, {user.name} 👋
        </h2>
        <p className="text-gray-600">
          Create unlimited resumes and choose beautiful templates
        </p>
      </div>

      {/* Actions */}
      <div className="flex flex-col md:flex-row justify-center gap-4 mb-12">
        <button
          onClick={() => navigate("/resume-builder")}
          className="px-10 py-3 rounded-full font-semibold shadow-md hover:scale-105 transition bg-[#a8d6cf]"
        >
          + Create Resume
        </button>

        <input
          type="text"
          placeholder="Search Templates..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="px-5 py-3 rounded-full border w-full md:w-72"
        />
      </div>

      {/* Resumes */}
      <h3 className="text-2xl font-bold mb-4">Your Resumes</h3>

      {resumes.length === 0 && (
        <p className="text-gray-500 mb-6">
          No resumes yet. Start by creating one 🚀
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-14">
        {resumes.map((resume) => (
          <div
            key={resume.id}
            className="bg-white/80 backdrop-blur rounded-2xl p-4 shadow hover:shadow-xl transition"
          >
            <h4 className="font-semibold mb-2">
              {resume.name || "Untitled Resume"}
            </h4>

            <p className="text-sm text-gray-600 mb-4">
              {resume.summary?.slice(0, 70) || "No summary"}...
            </p>

            <div className="flex justify-between">
              <button
                onClick={() =>
                  navigate("/resume-preview", { state: resume })
                }
                className="text-sm px-3 py-1 rounded-full bg-[#a8d6cf]"
              >
                View
              </button>

              <button
                onClick={() =>
                  navigate("/resume-builder", { state: resume })
                }
                className="text-sm px-3 py-1 rounded-full border"
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(resume.id)}
                className="text-sm px-3 py-1 rounded-full bg-red-500 text-white"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Templates */}
      <h3 className="text-2xl font-bold mb-4">Choose Template</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {filteredTemplates.map((t) => {
          const TemplateComponent = t.component;
          return (
            <div
              key={t.id}
              className="bg-white/80 backdrop-blur rounded-2xl p-3 shadow hover:scale-105 transition"
            >
              <h4 className="font-semibold text-center mb-2">
                {t.name}
              </h4>
              <div className="h-70 overflow-hidden rounded">
                <TemplateComponent resume={{ name: user.name }} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Gradient Animation */}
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
      `}</style>
    </div>
  );
}

export default UserDashboard;
