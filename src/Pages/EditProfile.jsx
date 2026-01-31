import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

function EditProfile() {
  const navigate = useNavigate();

  const handleLogout = () => {
    Swal.fire({
      title: "Logout?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#000",
    }).then((res) => {
      if (res.isConfirmed) navigate("/login");
    });
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="text-xl">←</button>
          <h2 className="text-2xl font-bold">Edit Profile</h2>
        </div>

        <button
          onClick={handleLogout}
          className="border px-4 py-2 rounded hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>

      <form className="bg-gray-900 p-8 rounded-xl max-w-md mx-auto">
        <input className="w-full p-3 mb-4 bg-black border rounded" placeholder="New Email" />
        <input className="w-full p-3 mb-4 bg-black border rounded" placeholder="New Password" />
        <input className="w-full p-3 mb-6 bg-black border rounded" placeholder="Confirm Password" />

        <button className="w-full bg-white text-black py-3 rounded font-semibold">
          Save Changes
        </button>
      </form>
    </div>
  );
}

export default EditProfile;
