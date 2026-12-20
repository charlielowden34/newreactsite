import { createContext, useContext, useEffect, useState } from "react";
import { API_BASE_URL } from "../../../config/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const login = (user) => {
        setUser(user);
    }

    const updateUser = (updates) => {
        setUser((prev) => (prev ? { ...prev, ...updates } : prev));
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("darkMode");
    };

    useEffect(() => {
        const checkUser = async () => {
            try {
                const res = await fetch(`${API_BASE_URL}/user/check-user`, {
                    credentials: "include",
                });
                const data = await res.json();

                if (data.status === "Success") {
                    setUser(data.user);
                } else {
                    setUser(null);
                }
            } catch (err) {
                setUser(null);
            } finally {
                setLoading(false);
            }
        };
        checkUser();
    }, []);

    return (
        <AuthContext.Provider value={{ user, loading, login, logout, updateUser }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => {
    return useContext(AuthContext);
}