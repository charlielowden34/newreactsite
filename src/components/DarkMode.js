import {
    createContext,
    useCallback,
    useContext,
    useState,
    useEffect,
} from "react";
import { useAuth } from "./user/auth/auth";

const ThemeContext = createContext(null);

export const ThemeProvider = ({ children }) => {
    const { user } = useAuth();
    const [dark, setDark] = useState(false);

    const applyTheme = useCallback((nextDark) => {
        const enabled = Boolean(nextDark);

        setDark(enabled);
        document.body.classList.toggle("dark-mode", enabled);

        if (enabled) {
            localStorage.setItem("darkMode", "true");
        } else {
            localStorage.removeItem("darkMode");
        }
    }, []);

    useEffect(() => {
        applyTheme(user && user.darkMode === true);
    }, [user, applyTheme]);

    const enable = () => {
        applyTheme(!dark);
    };

    return (
        <ThemeContext.Provider value={{ dark, enable, setTheme: applyTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => {
    return useContext(ThemeContext);
};