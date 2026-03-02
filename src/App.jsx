import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

import Login from "./pages/Login";
import ProtectedRoute from "./Components/ProtectedRoute";
import LoadingSpinner from "./Components/LoadingSpinner";

/* Lazy Loaded Pages */
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const EmployeeDashboard = lazy(() => import("./pages/EmployeeDashboard"));

function App() {
  const { token, user } = useSelector((state) => state.auth);

  console.log("App render - Auth state:", { token, user });

  return (
    <BrowserRouter>
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          {/* LOGIN ROUTE */}
          <Route 
            path="/login" 
            element={<Login />} 
          />

          {/* ROOT ROUTE - Redirect based on auth */}
          <Route
            path="/"
            element={
              token ? (
                user?.role === "admin" ? (
                  <Navigate to="/admin" replace />
                ) : (
                  <Navigate to="/employee" replace />
                )
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* ADMIN ROUTE */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute role="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          {/* EMPLOYEE ROUTE */}
          <Route
            path="/employee"
            element={
              <ProtectedRoute role="employee">
                <EmployeeDashboard />
              </ProtectedRoute>
            }
          />

          {/* CATCH ALL ROUTE */}
          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;