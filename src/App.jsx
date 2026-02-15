import { Routes, Route } from "react-router-dom";

import WelcomePage from "./Pages/WelcomePage.jsx";
import SignUpForm from "./Pages/SignUpForm.jsx";
import Login from "./Pages/Login.jsx";

import UserDashboard from "./Pages/UserDashboard.jsx";
import AdminDashboard from "./Pages/AdminDashboard.jsx";

import EditProfile from "./Pages/EditProfile.jsx";
import ResumeBuilder from "./Pages/ResumeBuilder.jsx";
import ResumePreview from "./Pages/ResumePreview.jsx";
import AIImproveResume from "./Pages/AIImproveResume.jsx";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<WelcomePage />} />
        <Route path="/signup" element={<SignUpForm />} />
        <Route path="/login" element={<Login />} />

        <Route path="/user-dashboard" element={<UserDashboard />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />

        <Route path="/edit-profile" element={<EditProfile />} />
        <Route path="/resume-builder" element={<ResumeBuilder />} />
        <Route path="/resume-preview" element={<ResumePreview />} />
        <Route path="/ai-improve" element={<AIImproveResume />} />
      </Routes>
    </div>
  );
}

export default App;
