import { useParams, Navigate } from "react-router-dom";

const ProtectedUserRoute = ({ children }) => {
  const { id } = useParams();
  const user = JSON.parse(localStorage.getItem("user"));

  // ❌ chưa login hoặc sai id
  if (!user || user.id != id) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedUserRoute;