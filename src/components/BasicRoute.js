import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "./user/auth/auth";

export const BasicRoute = ({ children }) => {
    const { user, loading } = useAuth();
    const location = useLocation();
    const from = location.state?.from;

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
        user ? <Navigate to={from && from !== "/user/login" ? from : "/"} replace /> : children
    );
};
