import { useState } from "react";
import Navbar from "../Components/Navbar";
import Sidebar from "../Components/Sidebar";
import { useAuth } from "../Context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <Navbar toggleSidebar={() => setIsOpen(!isOpen)} />

      <div className="flex">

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

        <div className="p-6 flex-1 w-full">
          <h2 className="text-xl md:text-2xl font-bold mb-4">
            Welcome to your Dashboard, {user?.name}
          </h2>

          <p className="text-gray-600">
            Use the sidebar to navigate through products, cart, and profile.
          </p>
        </div>
      </div>
    </div>
  );
}
