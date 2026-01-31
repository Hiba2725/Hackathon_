import { useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

function AIImproveResume() {
  const location = useLocation();
  const navigate = useNavigate();
  const resume = location.state;

  if (!resume) {
    return (
      <div className="min-h-screen flex items-center justify-center font-[Poppins]">
        <p>No resume data found.</p>
      </div>
    );
  }

  /* AI Improved Content */
  const improvedResume = {
    ...resume,
    id: Date.now(),
    summary:
      resume.summary ||
      "Motivated and detail-oriented professional with strong problem-solving skills and a passion for delivering high-quality results.",
    experience:
      resume.experience ||
      "Proven experience working in fast-paced environments, collaborating with teams, and meeting deadlines efficiently.",
    skills:
      resume.skills ||
      "Communication, teamwork, leadership, time management, and technical expertise.",
    reference:
      resume.reference || "References available upon request.",
  };

  /* SAVE TO LOCAL STORAGE */
  const applyChanges = () => {
    Swal.fire({
      title: "Apply AI Improvements?",
      text: "AI ne resume improve kar diya hai. Save karna chahte ho?",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#a8d6cf",
      confirmButtonText: "Yes, Save",
    }).then((result) => {
      if (result.isConfirmed) {
        const storedResumes =
          JSON.parse(localStorage.getItem("resumes")) || [];

        localStorage.setItem(
          "resumes",
          JSON.stringify([...storedResumes, improvedResume])
        );

        Swal.fire({
          icon: "success",
          title: "Saved Successfully ✨",
          text: "Resume dashboard me save ho gaya!",
          confirmButtonColor: "#a8d6cf",
        });

        navigate("/user-dashboard");
      }
    });
  };

  return (
    <div className="relative min-h-screen px-6 py-6 font-[Poppins] overflow-hidden">
      {/* SAME Gradient Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#c9e7e2] via-[#ffd1d1] to-[#a8d6cf] animate-gradient" />

      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <button
          onClick={() => navigate(-1)}
          className="px-5 py-2 rounded-full bg-white/80 backdrop-blur shadow hover:scale-105 transition"
        >
          ← Back
        </button>

        <h1 className="text-3xl font-extrabold">
          AI Resume Suggestions ✨
        </h1>

        <div />
      </div>

      {/* Content */}
      <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto mb-8">
        {/* Original */}
        <div className="bg-white/80 backdrop-blur rounded-2xl p-6 shadow">
          <h2 className="text-xl font-bold mb-3">Original Resume</h2>
          <p><strong>Summary:</strong> {resume.summary || "—"}</p>
          <p className="mt-3"><strong>Experience:</strong> {resume.experience || "—"}</p>
          <p className="mt-3"><strong>Skills:</strong> {resume.skills || "—"}</p>
          <p className="mt-3"><strong>Reference:</strong> {resume.reference || "—"}</p>
        </div>

        {/* Improved */}
        <div className="bg-white/80 backdrop-blur rounded-2xl p-6 shadow border-4 border-[#a8d6cf]">
          <h2 className="text-xl font-bold mb-3">AI Improved Version ✨</h2>
          <p><strong>Summary:</strong> {improvedResume.summary}</p>
          <p className="mt-3"><strong>Experience:</strong> {improvedResume.experience}</p>
          <p className="mt-3"><strong>Skills:</strong> {improvedResume.skills}</p>
          <p className="mt-3"><strong>Reference:</strong> {improvedResume.reference}</p>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex justify-center gap-4">
        <button
          onClick={() => navigate(-1)}
          className="px-8 py-3 rounded-full font-semibold shadow hover:scale-105 transition bg-white"
        >
          ← Back
        </button>

        <button
          onClick={applyChanges}
          className="px-8 py-3 rounded-full font-semibold shadow hover:scale-105 transition bg-[#a8d6cf]"
        >
          ✅ Save to Dashboard
        </button>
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

export default AIImproveResume;
