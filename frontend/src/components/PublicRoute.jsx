import { useContext } from "react";
import { Navigate } from "react-router";
import { AuthContext } from "../context/AuthContext";

function PublicRoute({ children }) {

    const { authUser, isLoading } = useContext(AuthContext);

    if (isLoading) {
        return <div>Loading...</div>;
    }

    if (authUser) {
        return <Navigate to="/home" replace />;
    }

    return children;
}

export default PublicRoute;