import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 min-h-screen bg-gray-50 border-r px-6 py-8">

      <h2 className="text-xl font-semibold mb-10 tracking-wide">
        <NavLink to="/dashboard">Dashboard </NavLink>
      </h2>

      <nav className="flex flex-col gap-2">

        <NavLink
          to="/product"
          className={({ isActive }) =>
            `relative px-4 py-3 rounded-lg transition ${
              isActive
                ? "bg-white shadow-sm font-medium"
                : "hover:bg-gray-100"
            }`
          }
        >
          {({ isActive }) => (
            <div className="flex items-center gap-3">
              {isActive && (
                <span className="absolute left-0 top-0 h-full w-1 bg-black rounded-r-lg"></span>
              )}
              <span>📦</span>
              <span>Products</span>
            </div>
          )}
        </NavLink>

        <NavLink
          to="/cart"
          className={({ isActive }) =>
            `relative px-4 py-3 rounded-lg transition ${
              isActive
                ? "bg-white shadow-sm font-medium"
                : "hover:bg-gray-100"
            }`
          }
        >
          {({ isActive }) => (
            <div className="flex items-center gap-3">
              {isActive && (
                <span className="absolute left-0 top-0 h-full w-1 bg-black rounded-r-lg"></span>
              )}
              <span>🛒</span>
              <span>Cart</span>
            </div>
          )}
        </NavLink>

        <NavLink
          to="/profile"
          className={({ isActive }) =>
            `relative px-4 py-3 rounded-lg transition ${
              isActive
                ? "bg-white shadow-sm font-medium"
                : "hover:bg-gray-100"
            }`
          }
        >
          {({ isActive }) => (
            <div className="flex items-center gap-3">
              {isActive && (
                <span className="absolute left-0 top-0 h-full w-1 bg-black rounded-r-lg"></span>
              )}
              <span>👤</span>
              <span>Profile</span>
            </div>
          )}
        </NavLink>

      </nav>
    </div>
  );
}
