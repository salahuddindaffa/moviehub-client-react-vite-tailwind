import { Navigate } from "react-router";
export default function ProtectedRoute({ children }) {
  return localStorage.getItem("Access_Token") ? (
    children
  ) : (
    <Navigate to="/login" replace />
  );
}
