import { BrowserRouter as Router, Route, Routes, Navigate, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Login from "./pages/Login/Login";
import Signup from "./pages/Signup/Signup";
import ForgotPassword from "./pages/ForgotPassword/ForgotPassword";
import Home from "./pages/Home/Home";
import Profile from "./pages/Profile/Profile";
import NetworkPage from "./pages/Network/NetworkPage";
import Store from "./pages/Store/Store";
import Create from "./pages/Create/Create";
import Policy from "./pages/Policies/Policy";
import Settings from "./pages/Settings/Settings";
import AISearch from "./pages/AISearch/AISearch";
import About from "./pages/About/About";
import { AuthProvider, useAuth } from "./context/AuthContext";

const pageVariants = {
    initial: { opacity: 0.5 },
    animate: { opacity: 1 },
    exit: { opacity: 0.5 },
};

const pageTransition = { duration: 0.2 };

// Fades every page in and out when the route changes.
function AnimatedPage({ children }) {
    return (
        <motion.div
            initial="initial"
            animate="animate"
            exit="exit"
            variants={pageVariants}
            transition={pageTransition}
        >
            {children}
        </motion.div>
    );
}

// Route paths are matched case-insensitively, so /create and /Create both work.
const pages = [
    { path: "/signup", element: <Signup /> },
    { path: "/ForgetPassword", element: <ForgotPassword /> },
    { path: "/CoachProfile", element: <Profile role="coach" /> },
    { path: "/PlayerProfile", element: <Profile role="player" /> },
    { path: "/home", element: <Home /> },
    { path: "/network", element: <NetworkPage /> },
    { path: "/store", element: <Store /> },
    { path: "/policies", element: <Policy /> },
    { path: "/settings", element: <Settings /> },
    { path: "/Create", element: <Create /> },
    { path: "/AISearch", element: <AISearch /> },
    { path: "/aboutus", element: <About /> },
];

function AnimatedRoutes() {
    const location = useLocation();
    const { isAuthorized, login } = useAuth();

    return (
        <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
                <Route
                    path="/"
                    element={
                        isAuthorized ? <Navigate to="/home" replace /> : <Login onLogin={login} />
                    }
                />
                {pages.map(({ path, element }) => (
                    <Route key={path} path={path} element={<AnimatedPage>{element}</AnimatedPage>} />
                ))}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </AnimatePresence>
    );
}

function App() {
    return (
        <AuthProvider>
            <Router>
                <AnimatedRoutes />
            </Router>
        </AuthProvider>
    );
}

export default App;
