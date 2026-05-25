import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "./user/auth/auth";

export const BasicRoute = ({ children }) => {
    const { user, loading } = useAuth();
    const location = useLocation();
    const from = location.state?.from;

    if (loading) {
        return (
            <div className="flex justify-center items-center bg-[#272b36] h-[100vh] py-16">
                <span className="relative flex items-center justify-center size-24">
                    <span className="absolute inline-flex h-full w-full animate-[ping_2s_cubic-bezier(0,0.5,1,2)_infinite] rounded-full bg-[#61dafb]"></span>
                    <span className="relative inline-flex items-center justify-center size-24 animate-pulse rounded-full bg-[#61dafb] text-xs text-slate-500">
                        <span className="absolute inline-flex h-1/2 w-1/2 animate-[ping_2s_cubic-bezier(0,0.5,1,2)_infinite] rounded-full bg-slate-500"></span>
                        Please wait...</span>
                </span>
            </div>
        )
    }

    return (
        user ? <Navigate to={from && from !== "/user-login" && from !== "/user/login" ? from : "/my-account"} replace /> : children
    );
};