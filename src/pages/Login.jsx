import { useState } from "react";
import { useDispatch } from "react-redux";
import { login } from "../features/authSlice";
import { useNavigate } from "react-router-dom";

function Login() {
  const [selectedRole, setSelectedRole] = useState("admin");
  const [form, setForm] = useState({ 
    username: "Admin", 
    password: "", 
    remember: false 
  });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleRoleChange = (role) => {
    setSelectedRole(role);
    setForm({
      username: role === "admin" ? "Admin" : "Employee",
      password: "",
      remember: false
    });
  };

  const handleLogin = async () => {
    const mockResponse = {
      data: {
        role: selectedRole,
        user_id: selectedRole === "admin" ? "admin-123" : "employee-123",
        token: `mock-token-${selectedRole}-123`
      }
    };

    dispatch(login({
      user: { 
        role: mockResponse.data.role, 
        id: mockResponse.data.user_id, 
        name: selectedRole === "admin" ? "Admin User" : "Employee User" 
      },
      token: mockResponse.data.token
    }));

    navigate(mockResponse.data.role === "admin" ? "/admin" : "/employee");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">HRMS Login</h1>
          <p className="text-gray-600">Select your role and login to continue</p>
        </div>

        {/* Login Form Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          {/* Role Selection Icons */}
          <div className="flex justify-center mb-6">
            <div className="bg-gray-100 p-1 rounded-lg flex">
              <button
                onClick={() => handleRoleChange("admin")}
                className={`flex items-center px-4 py-2 rounded-md transition-all duration-200 ${
                  selectedRole === "admin"
                    ? "bg-blue-600 text-white shadow-md"
                    : "text-gray-600 hover:text-gray-800"
                }`}
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Admin
              </button>
              <button
                onClick={() => handleRoleChange("employee")}
                className={`flex items-center px-4 py-2 rounded-md transition-all duration-200 ${
                  selectedRole === "employee"
                    ? "bg-orange-600 text-white shadow-md"
                    : "text-gray-600 hover:text-gray-800"
                }`}
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Employee
              </button>
            </div>
          </div>

          {/* Role Description */}
          <div className="text-center mb-6">
            <h2 className={`text-xl font-semibold ${
              selectedRole === "admin" ? "text-blue-600" : "text-orange-600"
            }`}>
              {selectedRole === "admin" ? "Admin Login" : "Employee Login"}
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              {selectedRole === "admin" 
                ? "Manage your team and tasks efficiently" 
                : "Access your tasks and update progress"
              }
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={(e) => { e.preventDefault(); handleLogin(); }} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
              <div className="relative">
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder={selectedRole === "admin" ? "Admin" : "Employee"}
                  value={form.username}
                  onChange={(e) => setForm({ ...form, username: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <div className="relative">
                <input
                  type="password"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  checked={form.remember}
                  onChange={(e) => setForm({ ...form, remember: e.target.checked })}
                />
                <span className="ml-2 text-sm text-gray-700">Remember Me</span>
              </label>
            </div>

            <button
              type="submit"
              className={`w-full py-3 rounded-lg font-semibold transition duration-200 ${
                selectedRole === "admin"
                  ? "bg-blue-600 text-white hover:bg-blue-700"
                  : "bg-orange-600 text-white hover:bg-orange-700"
              }`}
            >
              Login as {selectedRole === "admin" ? "Admin" : "Employee"}
            </button>
          </form>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-600">
          <p>&copy; 2026 HRMS Task Management System. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}

export default Login;