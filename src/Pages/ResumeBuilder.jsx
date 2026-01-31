import { useState } from "react";
import { useNavigate } from "react-router-dom";

function ResumeBuilder() {
  const navigate = useNavigate();

  const [resume, setResume] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    summary: "",
    experience: "",
    skills: "",
    reference: "",
    template: 1,
    color: "indigo",
  });

  const colorClasses = {
    indigo: "text-indigo-600 border-indigo-600",
    red: "text-red-600 border-red-600",
    green: "text-green-600 border-green-600",
    blue: "text-blue-600 border-blue-600",
    black: "text-black border-black",
  };

  return (
    <div className="relative min-h-screen px-6 py-6 font-[Poppins] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#c9e7e2] via-[#ffd1d1] to-[#a8d6cf] animate-gradient" />

      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <button
          onClick={() => navigate(-1)}
          className="px-5 py-2 rounded-full bg-white/80 backdrop-blur shadow hover:scale-105 transition"
        >
          ← Back
        </button>
        <h1 className="text-3xl font-extrabold">Resume Builder</h1>
        <div />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* FORM */}
        <div className="bg-white/80 backdrop-blur rounded-2xl p-6 shadow-lg max-h-[80vh] overflow-y-auto">
          <h2 className="text-xl font-semibold mb-4">Enter Your Details</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {["name", "email", "phone", "address"].map((field) => (
              <input
                key={field}
                className="p-3 border rounded"
                placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                value={resume[field]}
                onChange={(e) =>
                  setResume({ ...resume, [field]: e.target.value })
                }
              />
            ))}
          </div>

          {["summary", "experience", "skills", "reference"].map((field) => (
            <textarea
              key={field}
              className="p-3 border rounded w-full mt-4"
              rows={field === "skills" || field === "reference" ? 2 : 3}
              placeholder={field.toUpperCase()}
              value={resume[field]}
              onChange={(e) =>
                setResume({ ...resume, [field]: e.target.value })
              }
            />
          ))}

          {/* Templates */}
          <h3 className="font-semibold mt-6 mb-3">Choose Template</h3>
          <div className="flex gap-3 mb-6">
            {[1, 2, 3].map((t) => (
              <button
                key={t}
                onClick={() => setResume({ ...resume, template: t })}
                className={`w-20 h-24 rounded-xl font-semibold transition ${
                  resume.template === t
                    ? "bg-[#a8d6cf]"
                    : "bg-white border hover:bg-gray-100"
                }`}
              >
                T{t}
              </button>
            ))}
          </div>

          {/* Colors */}
          <h3 className="font-semibold mb-3">Resume Color</h3>
          <div className="flex gap-3">
            {["indigo", "red", "green", "blue", "black"].map((c) => (
              <button
                key={c}
                onClick={() => setResume({ ...resume, color: c })}
                className={`w-10 h-10 rounded-full ${
                  resume.color === c ? "ring-2 ring-offset-2" : ""
                } ${
                  c === "indigo"
                    ? "bg-indigo-600"
                    : c === "red"
                    ? "bg-red-600"
                    : c === "green"
                    ? "bg-green-600"
                    : c === "blue"
                    ? "bg-blue-600"
                    : "bg-black"
                }`}
              />
            ))}
          </div>
        </div>

        {/* PREVIEW */}
        <div className="bg-white/80 backdrop-blur rounded-2xl p-6 shadow-lg max-h-[80vh] overflow-y-auto">
          <h2 className="text-xl font-semibold mb-4">Live Preview</h2>

          <div className="border rounded p-4">
            {resume.template === 1 && <Template1 resume={resume} />}
            {resume.template === 2 && <Template2 resume={resume} />}
            {resume.template === 3 && <Template3 resume={resume} />}
          </div>

          <div className="text-center mt-6">
            <button
              onClick={() =>
                navigate("/resume-preview", { state: resume })
              }
              className="px-10 py-3 rounded-full font-semibold shadow-md hover:scale-105 transition bg-[#a8d6cf]"
            >
              View Resume
            </button>
          </div>
        </div>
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

/* ================== TEMPLATES ================== */

function Template1({ resume }) {
  return (
    <div className={`p-4 border ${resume.color}`}>
      <h2 className="text-2xl font-bold">{resume.name || "Your Name"}</h2>
      <p>{resume.email} | {resume.phone}</p>
      <p>{resume.address}</p>
      <hr className="my-2" />
      <p>{resume.summary}</p>
      <p>{resume.experience}</p>
      <p>{resume.skills}</p>
      <p>{resume.reference}</p>
    </div>
  );
}

function Template2({ resume }) {
  return (
    <div className="p-4 text-center">
      <h2 className="text-3xl font-extrabold uppercase">{resume.name || "Your Name"}</h2>
      <p className="text-sm">{resume.email} • {resume.phone}</p>
      <hr className="my-3" />
      <h4 className="font-semibold">About Me</h4>
      <p>{resume.summary}</p>
      <h4 className="font-semibold mt-2">Experience</h4>
      <p>{resume.experience}</p>
      <h4 className="font-semibold mt-2">Skills</h4>
      <p>{resume.skills}</p>
    </div>
  );
}

function Template3({ resume }) {
  return (
    <div className="p-4">
      <div className="flex justify-between">
        <h2 className="text-xl font-bold">{resume.name || "Your Name"}</h2>
        <span>{resume.email}</span>
      </div>
      <p className="italic">{resume.summary}</p>
      <ul className="list-disc ml-5 mt-2">
        <li>{resume.experience}</li>
        <li>{resume.skills}</li>
        <li>{resume.reference}</li>
      </ul>
    </div>
  );
}

export default ResumeBuilder;
