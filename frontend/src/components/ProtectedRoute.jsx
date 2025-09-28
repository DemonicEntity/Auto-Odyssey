
// // Description: A component that protects routes from unauthenticated access.
// // If the user is not authenticated, they are redirected to the login page.
// import { Navigate, useLocation } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';

// import { useEffect, useState } from 'react';
// import API from '../api/axios'; // Optional: for role/ token validation and verification.

// export default function ProtectedRoute({ children, adminOnly = false }) {
//     const { user, logout } = useAuth();
//     const location = useLocation();
//     const [loading, setLoading] = useState(true);
//     const [isValid, setIsValid] = useState(false);
//     // const [role, setRole] = useState(null);

//     useEffect(() => {
//         const verifyUser = async () => {
//             if (!user) {
//                 setLoading(false);
//                 setIsValid(false);
//                 return;
//             }

//             try {
//                 // Make API call to verify the user's token
//                 const res = await API.get("/auth/verify", {
//                     headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
//                 });

//                 // Backend should respond with valid user info
//                 if (res.data.valid) {
//                     setIsValid(true);
//                 } else {
//                     logout();
//                     setIsValid(false);
//                 }
//             } catch (error) {
//                 console.error("Token verification failed:", error);
//                 logout();
//                 setIsValid(false);
//             } finally {
//                 setLoading(false);
//             }
//         };

//         verifyUser();
//     }, [user, logout]);

//     if (loading) {
//         return (
//             <div className="flex items-center justify-center h-screen">
//                 <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
//             </div>
//         );
//     }

//     if (!user || !isValid) {
//         // Redirect to login with original path stored
//         return <Navigate to="/login" state={{ from: location }} replace />;
//     }

//     if (adminOnly && user.role !== 'admin') {
//         return <Navigate to="/" replace />;
//     }

//     return children;
// }

import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, adminOnly = false }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  // Show loading spinner while AuthContext is fetching user
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // Redirect to login if user is not logged in
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Redirect non-admin users from admin-only routes
  if (adminOnly && user.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  // Render the protected content
  return children;
}
