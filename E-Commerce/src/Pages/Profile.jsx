import { useState } from "react";
import Navbar from "../Components/Navbar";
import Sidebar from "../Components/Sidebar";
import { useAuth } from "../Context/AuthContext";

export default function Profile() {
  const { user, setUser } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [password, setPassword] = useState(user?.password || "");

  const handleSave = () => {
    const updatedUser = { name, email, password };

    localStorage.setItem("user", JSON.stringify(updatedUser));

    const session = JSON.parse(localStorage.getItem("session"));
    if (session) {
      session.user = updatedUser;
      localStorage.setItem("session", JSON.stringify(session));
    }

    setUser(updatedUser);

    alert("Profile updated successfully!");
  };

  return (
    <div>
      <Navbar toggleSidebar={() => setIsOpen(!isOpen)} />

      <div className="flex relative">

        {isOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-40 z-40 md:hidden"
            onClick={() => setIsOpen(false)}
          />
        )}

        <div
          className={`fixed md:static top-0 left-0 h-full z-50 transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0`}
        >
          <Sidebar />
        </div>

        <div className="flex-1 p-4 md:p-6 w-full flex justify-center">
          <div className="w-full max-w-md">
            <h2 className="text-xl md:text-2xl font-bold mb-6">
              Profile
            </h2>

            <input
              type="text"
              placeholder="Name"
              className="w-full mb-3 p-2 border rounded"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              type="email"
              placeholder="Email"
              className="w-full mb-3 p-2 border rounded"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full mb-4 p-2 border rounded"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              onClick={handleSave}
              className="bg-green-600 text-white px-4 py-2 rounded w-full sm:w-auto"
            >
              Save Changes
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
