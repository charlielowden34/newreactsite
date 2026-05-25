import { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./user/auth/auth";

const ThemeContext = createContext(null);

export const ThemeProvider = ({ children }) => {
    const { user } = useAuth();
    const [dark, setDark] = useState(false);

    useEffect(() => {
        if (user && user.darkMode === true) {
            setDark(true);
            document.body.classList.add("dark-mode");
            localStorage.setItem("darkMode", `${typeof user.darkMode === "boolean"}`);
        } else {
            setDark(false);
            localStorage.removeItem("darkMode");
            document.body.classList.remove("dark-mode");
        }
    }, [user]);

    const enable = () => {
        setDark((prev) => {
            if (!prev) {
                document.body.classList.add("dark-mode");
                localStorage.setItem("darkMode", `${typeof user.darkMode === "boolean"}`);
            } else {
                document.body.classList.remove("dark-mode");
                localStorage.removeItem("darkMode");
            }
            return !prev;
        });
    };

    return (
        <ThemeContext.Provider value={{ dark, enable }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => {
    return useContext(ThemeContext);
};