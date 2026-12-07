import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import axios from "axios";

const ProtectedRoute = ({ children }) => {
  const [permission, setPermission] = useState(() =>
    localStorage.getItem("JWT_TOKEN") ? null : false
  );

  useEffect(() => {
    const token = JSON.parse(localStorage.getItem("JWT_TOKEN"));
    if (!token) return;

    const verifyToken = async () => {
      try {
        const { data } = await axios.get("http://localhost:8080/v1/verify", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setPermission(Boolean(data?.status));
      } catch {
        setPermission(false);
      }
    };

    verifyToken();
  }, []);

  if (permission === null) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#090b16] text-slate-200">
        Loading...
      </div>
    );
  }

  return permission ? children : <Navigate to="/login" replace />;
};

export default ProtectedRoute;

