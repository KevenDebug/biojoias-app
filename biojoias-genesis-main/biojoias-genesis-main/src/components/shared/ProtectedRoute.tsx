import { Navigate } from "react-router-dom";
import { useAuth, Role } from "@/contexts/AuthContext";

interface Props {
  children: React.ReactNode;
  roles?: Role[];
}

export function ProtectedRoute({ children, roles }: Props) {
  const { isAuthenticated, usuario } = useAuth();

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  if (roles && usuario && !roles.includes(usuario.role)) {
    return <Navigate to="/sem-permissao" replace />;
  }

  return <>{children}</>;
}
