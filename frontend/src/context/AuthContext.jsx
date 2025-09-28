// Importing necessary modules from React.
// 'createContext' is used to create a new context.
// 'useContext' is used to consume the context in functional components.
// 'useState' is used to manage state in functional components.
// 'useEffect' is used to perform side effects in functional components.
import { createContext, useContext, useState, useEffect } from "react";
import API from "../api/axios";

// Creating a new context for authentication.
const AuthContext = createContext();

// Custom hook to use the AuthContext for easy access in components.
export const useAuth = () => useContext(AuthContext);
export const AuthProvider = ({ children }) => {

    // States to hold the user information and authentication token and shit.
    const [user, setUser] = useState(null); // Null means not logged in !!
    //const [token, setToken] = useState(null);
    const [loading, setLoading] = useState(true);

    // // Loading user/token from local storage when the app starts up.
    // useEffect(() => {

    //     // 'storedUser' and 'storedToken' have user info and token stored in them.
    //     const storedUser = localStorage.getItem("user");
    //     const storedToken = localStorage.getItem("token");

        
    //     if (storedUser && storedToken) {
    //         setUser(JSON.parse(storedUser));
    //         setToken(storedToken);
    //     }
    // }, []);

    useEffect(() => {
        const fetchUser = async () => {
            const token = localStorage.getItem("token");
            if (!token) {
                setUser(null);
                setLoading(false);
                return;
            }

            try {
                // Fetching user data including its role from backend.
                const res = await API.get("/auth/me", 
                    {headers: { Authorization: `Bearer ${token}` }
                });

                setUser(res.data.user);
                localStorage.setItem("user", JSON.stringify(res.data.user));
            } catch (error) {
                console.error("Error fetching user:", error);
                setUser(null);
                localStorage.removeItem("user");
                localStorage.removeItem("token");

                // // If there is an error (like token expired), user gets yeeted out aka logged out.
                // const storedUser = localStorage.getItem("user");
                // if (storedUser) setUser(JSON.parse(storedUser));
                
                // // 'setUser(null)' means no user is logged in.
                // else setUser(null);
            } finally {
                // setLoading(false) means the loading is done.
                setLoading(false);
            }
        };

        fetchUser();
    }, []);

    // Login Function.

    const login = (userData, token) => {
        setUser(userData); 
        localStorage.setItem("user", JSON.stringify(userData));
        if (token) localStorage.setItem("token", token);
    }
    // const login = (userData, token) => {
    //     setUser(userData);
    //     setToken(token);
    //     localStorage.setItem("user", JSON.stringify(userData));
    //     localStorage.setItem("token", token);
    // };

    // Logout Function.
    const logout = () => {
        setUser(null);
        // setToken(null);
        localStorage.removeItem("user");
        localStorage.removeItem("token");
    };

    // Providing the user, token, login, and logout functions to the context consumers.
    return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};