import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "./user/auth/auth";

export const AuthRoute = ({ children }) => {
    const { user, loading } = useAuth();
    const location = useLocation();

    if (loading) {
        return (
            <div className="route-loading" role="status">
                <div className="loading-state">
                    <span className="spinner" aria-hidden="true" />
                    Please wait...
                </div>
            </div>
        );
    }
    return (
        <>
            {user ? children : <Navigate to={"/user/login"} replace state={{ from: location.pathname }} />}
        </>
    );
};
