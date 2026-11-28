import { Navigate } from "react-router-dom";
import { useAuthStore } from "../../store/useAuthStore";

type Props = {
  children: React.ReactNode;
};

export default function ProtectedRoute({ children }: Props) {
  const user = useAuthStore((state) => state.user);

  if (!user && !localStorage.getItem("token")) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}