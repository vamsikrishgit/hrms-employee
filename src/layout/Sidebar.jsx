import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

function Sidebar() {
  const { user } = useSelector((state) => state.auth);
  const location = useLocation();

  const activeClass = (path) =>
    location.pathname === path
      ? "bg-blue-600"
      : "hover:bg-gray-700";

  return (
    <div className="w-64 bg-gray-900 text-white p-5">
      <h2 className="text-2xl font-bold mb-8">HRMS</h2>

      {user?.role === "admin" && (
        <Link
          to="/admin"
          className={`block px-4 py-2 rounded mb-3 ${activeClass("/admin")}`}
        >
          Dashboard
        </Link>
      )}

      {user?.role === "employee" && (
        <Link
          to="/employee"
          className={`block px-4 py-2 rounded mb-3 ${activeClass("/employee")}`}
        >
          My Tasks
        </Link>
      )}
    </div>
  );
}

export default Sidebar;