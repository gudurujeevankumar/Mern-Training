import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";
import { clearStoredAuth, getStoredToken, setStoredAuth } from "../utils/auth";

const ProtectedRoute = ({ children }) => {
  const [permission, setPermission] = useState(() =>
    getStoredToken() ? null : false
  );

  useEffect(() => {
    const token = getStoredToken();
    if (!token) return;

    const verifyToken = async () => {
      try {
        const { data } = await axiosInstance.get("/v1/verify", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (data?.status) {
          setStoredAuth(null, data.user);
          setPermission(true);
        } else {
          clearStoredAuth();
          setPermission(false);
        }
      } catch {
        clearStoredAuth();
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
