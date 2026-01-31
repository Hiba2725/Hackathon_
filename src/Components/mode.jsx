function Mode({ darkMode, setDarkMode }) {
  return (
    <div className="flex items-center gap-2">
      <span className="font-medium text-sm">
        {darkMode ? "B&W Mode" : "Color Mode"}
      </span>

      <button
        onClick={() => setDarkMode(!darkMode)}
        className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors duration-300 ${
          darkMode ? "bg-gray-700" : "bg-gray-300"
        }`}
      >
        <div
          className={`w-4 h-4 bg-white rounded-full shadow-md transform transition-transform duration-300 ${
            darkMode ? "translate-x-6" : "translate-x-0"
          }`}
        />
      </button>
    </div>
  );
}

export default Mode;
