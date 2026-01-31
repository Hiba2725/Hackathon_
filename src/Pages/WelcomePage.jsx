import { useNavigate } from "react-router-dom";

function WelcomePage() {
  const navigate = useNavigate();

  return (
    <div
      className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden font-[Poppins]"
    >
      {/* Gradient Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#c9e7e2] via-[#ffd1d1] to-[#a8d6cf] animate-gradient" />

      {/* Floating Blobs */}
      <div className="absolute top-24 left-20 w-72 h-72 bg-[#a8d6cf] rounded-full blur-3xl opacity-60 animate-float" />
      <div className="absolute bottom-24 right-20 w-80 h-80 bg-[#ffbdbd] rounded-full blur-3xl opacity-60 animate-float delay-2000" />

      {/* Glass Card */}
      <div className="z-10 backdrop-blur-xl rounded-3xl px-14 py-14 text-center shadow-2xl border bg-white/80 animate-fadeIn max-w-xl">
        <h1 className="text-5xl font-extrabold mb-6 tracking-tight">
          Resume Builder
        </h1>

        <p className="mb-10 text-lg leading-relaxed text-gray-600">
          Build your professional resume easily. Create, edit and download
          resumes in seconds with a clean, modern and elegant experience.
        </p>

        <div className="flex gap-6 justify-center">
          <button
            onClick={() => navigate("/login")}
            className="font-semibold px-10 py-3 rounded-full shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300 bg-[#a8d6cf]"
          >
            Login
          </button>

          <button
            onClick={() => navigate("/signup")}
            className="font-semibold px-10 py-3 rounded-full border shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300 bg-white"
          >
            Sign Up
          </button>
        </div>
      </div>

      {/* Animations */}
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
        @keyframes float {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-40px); }
        }
        .animate-float {
          animation: float 12s ease-in-out infinite;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 1s ease-out forwards;
        }
      `}</style>
    </div>
  );
}

export default WelcomePage;
