import { createContext, useContext, useState } from "react";

// Keeps track of whether the demo user is logged in, so Login can sign in
// and the side menu's Logout button can sign out again.
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [isAuthorized, setIsAuthorized] = useState(false);

    const login = () => setIsAuthorized(true);
    const logout = () => {
        localStorage.removeItem("userDomain");
        setIsAuthorized(false);
    };

    return (
        <AuthContext.Provider value={{ isAuthorized, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
