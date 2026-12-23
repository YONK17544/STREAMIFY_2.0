import { useContext } from "react";
import { Navigate } from "react-router";
import { AuthContext } from "../context/AuthContext";

function ProtectedRoute({ children, requireOnboarding = true }) {
    const { authUser, isLoading } = useContext(AuthContext);

    if (isLoading) return <div>Loading...</div>;

    if (!authUser) {
        return <Navigate to="/login" replace />;
    }

    if (requireOnboarding && !authUser.isOnboarded) {
        return <Navigate to="/onboarding" replace />;
    }

    if (!requireOnboarding && authUser.isOnboarded) {
        return <Navigate to="/home" replace />;
    }

    return children;
}

export default ProtectedRoute;