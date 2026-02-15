import { useNavigate } from "react-router-dom";

function WelcomePage() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen font-[Poppins] overflow-hidden bg-gradient-to-br from-green-50 via-white to-blue-50 dark:from-[#0f2027] dark:via-[#203a43] dark:to-[#2c5364] transition-all duration-500">

      {/* Glow Background */}
      <div className="absolute top-30 left-10 w-96 h-96 bg-[#66b032]/30 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#0057a8]/30 rounded-full blur-3xl opacity-50"></div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 min-h-screen">

        {/* Title */}
        <h1 className="text-5xl md:text-6xl font-extrabold text-[#0057a8] dark:text-green-400 mb-6">
          Saylani Mass IT Hub
        </h1>

        {/* Subtitle */}
        <p className="max-w-2xl text-lg md:text-xl text-gray-700 dark:text-gray-300 leading-relaxed mb-10">
          A campus portal where students can report lost items, submit complaints,
          register as volunteers and receive real-time updates instantly.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 mb-16">
          <button
            onClick={() => navigate("/login")}
            className="px-12 py-4 rounded-xl font-semibold bg-[#0057a8] hover:bg-blue-800 text-white shadow-lg hover:scale-105 transition"
          >
            Login
          </button>

          <button
            onClick={() => navigate("/signup")}
            className="px-12 py-4 rounded-xl font-semibold bg-[#66b032] hover:bg-green-700 text-white shadow-lg hover:scale-105 transition"
          >
            Sign Up
          </button>
        </div>

        {/* Features Section */}
        <div className="grid md:grid-cols-3 gap-10 max-w-5xl w-full">

          <div className="p-8 rounded-2xl bg-white/70 dark:bg-white/10 backdrop-blur-md shadow-md hover:shadow-xl transition">
            <div className="text-4xl mb-3">🔍</div>
            <h3 className="text-xl font-semibold text-green-700 dark:text-green-400 mb-2">
              Lost & Found
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Report missing items and help others recover their belongings.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-white/70 dark:bg-white/10 backdrop-blur-md shadow-md hover:shadow-xl transition">
            <div className="text-4xl mb-3">🛠</div>
            <h3 className="text-xl font-semibold text-blue-700 dark:text-blue-400 mb-2">
              Complaints
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Submit campus issues directly to management and track status.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-white/70 dark:bg-white/10 backdrop-blur-md shadow-md hover:shadow-xl transition">
            <div className="text-4xl mb-3">🤝</div>
            <h3 className="text-xl font-semibold text-green-700 dark:text-green-400 mb-2">
              Volunteer
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Participate in campus events and gain experience & certificates.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default WelcomePage;
