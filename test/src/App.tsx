import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider } from "./context/AuthContex";
import Login from "./components/Login";
import AdminPage from "./components/AdminPage";
import CarsPage from "./components/CarsPage";
import MyCarsPage from "./components/MyCarsPage";
import Error from "./components/Error";

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const token = localStorage.getItem("authToken");
  return token ? <>{children}</> : <Navigate to="/" />;
};

function AppContent() {
  <div>
    <h1>LOGO</h1>
  </div>;
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/cars"
          element={
            <ProtectedRoute>
              <CarsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-cars"
          element={
            <ProtectedRoute>
              <MyCarsPage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Error />} />
      </Routes>
    </Router>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
