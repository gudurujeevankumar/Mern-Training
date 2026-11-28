import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import PostCreation from "../pages/PostCreation";
import Dashboard from "../components/dashboard/Dashboard";
import DashboardHome from "../components/dashboard/DashboardHome";
import EditPost from "../components/dashboard/EditPost";
import ProtectedRoute from "../components/ProtectedRoute";

export const routes = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/dashboard",
    element: (
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <DashboardHome />,
      },
      {
        path: "createpost",
        element: <PostCreation />,
      },
      {
        path: "editpost/:id",
        element: <EditPost />,
      },
    ],
  },
]);
