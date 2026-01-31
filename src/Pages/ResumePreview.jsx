import Swal from "sweetalert2";
import { useLocation, useNavigate } from "react-router-dom";
import jsPDF from "jspdf";

function ResumePreview() {
  const navigate = useNavigate();
  const location = useLocation();
  const resume = location.state;

  if (!resume) {
    return (
      <div className="min-h-screen flex items-center justify-center font-[Poppins]">
        <p>No resume data found.</p>
      </div>
    );
  }

  const downloadPDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(20);
    doc.text(resume.name || "Your Name", 20, 20);

    doc.setFontSize(12);
    doc.text(`${resume.email} | ${resume.phone}`, 20, 30);
    doc.text(resume.address || "", 20, 38);

    doc.setFontSize(14);
    doc.text("Professional Summary", 20, 55);
    doc.setFontSize(11);
    doc.text(resume.summary || "", 20, 63, { maxWidth: 170 });

    doc.setFontSize(14);
    doc.text("Experience", 20, 90);
    doc.setFontSize(11);
    doc.text(resume.experience || "", 20, 98, { maxWidth: 170 });

    doc.setFontSize(14);
    doc.text("Skills", 20, 125);
    doc.setFontSize(11);
    doc.text(resume.skills || "", 20, 133, { maxWidth: 170 });

    doc.setFontSize(14);
    doc.text("Reference", 20, 155);
    doc.setFontSize(11);
    doc.text(resume.reference || "", 20, 163, { maxWidth: 170 });

    doc.save("My_Resume.pdf");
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

        <h1 className="text-3xl font-extrabold">Resume Preview</h1>

        <div />
      </div>

      {/* Resume Card */}
      <div className="bg-white/80 backdrop-blur rounded-2xl p-8 shadow-lg max-w-3xl mx-auto mb-8">
        <h2 className="text-3xl font-extrabold mb-1">
          {resume.name || "Your Name"}
        </h2>

        <p className="text-sm text-gray-600 mb-2">
          {resume.email || "email@example.com"} •{" "}
          {resume.phone || "000-000-0000"}
        </p>

        <p className="text-sm text-gray-600 mb-4">
          {resume.address || "Your Address"}
        </p>

        <Section title="Professional Summary" text={resume.summary} />
        <Section title="Experience" text={resume.experience} />
        <Section title="Skills" text={resume.skills} />
        <Section title="Reference" text={resume.reference} />
      </div>

      {/* Buttons */}
      <div className="flex flex-col md:flex-row justify-center gap-4">
        <button
          onClick={downloadPDF}
          className="px-8 py-3 rounded-full font-semibold shadow hover:scale-105 transition bg-[#a8d6cf]"
        >
          📄 Download PDF
        </button>

        <button
          onClick={() => navigate("/ai-improve", { state: resume })}
          className="px-8 py-3 rounded-full font-semibold shadow hover:scale-105 transition bg-white"
        >
          ✨ AI Improve Resume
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

/* Reusable Section */
function Section({ title, text }) {
  return (
    <div className="mt-4">
      <h3 className="font-semibold mb-1">{title}</h3>
      <p className="text-gray-700">
        {text || `Add your ${title.toLowerCase()} here...`}
      </p>
    </div>
  );
}

export default ResumePreview;
