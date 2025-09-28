
// "Link" and "useNavigate" are used for navigation between different routes in my React application.
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Navbar() {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    const [role, setRole] = useState(null);

    useEffect(() => {
      if (token) {
        try {

          // "payload" is the decoded part of the JWT token which contains user information.
          // "atob" is used to decode the base64 encoded string.
          // "split" is used to separate the token into its three parts: header, payload, and signature.
          const payload = JSON.parse(atob(token.split(".")[1] || "{}" ));
          setRole(payload.role);
        } catch (error) {
          console.error("Invalid token", error);
          setRole(null);
        }
      } else {
        setRole(null);
      }
    }, [token]);

    // Making a function to handle user logout and redirecting to the login page.
    const handleLogout = () => {
        localStorage.removeItem("token");
        
        // Redirecting the user to the login page after logout.
        navigate("/login");
    };

    // const linkClasses = ({ isActive }) =>
    // `hover:text-blue-400 transition-colors ${
    //   isActive ? "text-blue-400 font-semibold underline" : "text-white"
    // }`;

    return (
    <nav className="bg-gray-900 text-white px-6 py-3 flex justify-between items-center shadow-md">
      {/* Logo / Title */}
      <h1 className="text-xl font-bold">🚗 Auto Odyssey</h1>

      {/* Nav Links */}
      <div className="flex gap-6 items-center">
        {/* Always visible */}
        <AnimatedLink to="/">Home</AnimatedLink>
        <AnimatedLink to="/feed">Feed</AnimatedLink>

        {token ? (
          <>
            <AnimatedLink to="/post-car">Post Car</AnimatedLink>
            <AnimatedLink to="/profile">Profile</AnimatedLink>

            {role === "admin" && (
              <AnimatedLink to="/admin">Admin Dashboard</AnimatedLink>
            )}

            <button
              onClick={handleLogout}
              className="px-3 py-1 rounded bg-red-600 hover:bg-red-700 transition-colors"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <AnimatedLink to="/login">Login</AnimatedLink>
            <AnimatedLink to="/register">Register</AnimatedLink>
          </>
        )}
      </div>
    </nav>
  );
}

/* 🔥 Reusable NavLink with sliding underline + neon glow */
function AnimatedLink({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `relative text-lg font-medium transition-colors duration-300
         ${isActive ? "text-blue-400" : "text-white"}
         after:content-[''] after:absolute after:w-0 after:h-[2px]
         after:left-0 after:-bottom-1 after:bg-gradient-to-r after:from-yellow-400 after:to-yellow-600
         after:shadow-[0_0_8px_rgba(250,204,21,0.8)]   /* ✨ Neon glow */
         after:transition-all after:duration-300 hover:after:w-full`
      }
    >
      {children}
    </NavLink>
  );
}
//     return (
//     <nav className="bg-gray-900 text-white px-6 py-3 flex justify-between items-center shadow-md">
//       <h1 className="text-xl font-bold">🚗 Auto Odyssey</h1>

//       <div className="flex gap-4 items-center">
//         <Link to="/" className="hover:text-blue-400">
//           Home
//         </Link>

//         {token ? (
//           <>
//             <Link to="/post-car" className="hover:text-blue-400">
//               Post Car
//             </Link>
//             <Link to="/profile" className="hover:text-blue-400">
//               Profile
//             </Link>

//             {role === "admin" && (
//               <Link
//                 to="/admin"
//                 className="hover:text-yellow-400 font-semibold"
//               >
//                 Admin Dashboard
//               </Link>
//             )}

//             <button
//               onClick={handleLogout}
//               className="px-3 py-1 rounded bg-red-600 hover:bg-red-700 transition-colors"
//             >
//               Logout
//             </button>
//           </>
//         ) : (
//           <>
//             <Link to="/login" className="hover:text-blue-400">
//               Login
//             </Link>
//             <Link to="/register" className="hover:text-blue-400">
//               Register
//             </Link>
//           </>
//         )}
//       </div>
//     </nav>
//   );
// }


/*
Updates made to the NavBar component:
  1. Reads the JWT token from localStorage.
  2. Decodes the payload with atob.
  3. Extracts the role and stores it in state.
  4. Conditionally shows Admin Dashboard if role === "admin".
  5. Keeps the normal flow for login/register vs. logged-in users.
*/

// Second update
/*
  1. Added background + hover to Logout to make it look like a button.
  2. Optional chaining when decoding JWT to avoid runtime errors.
  3. Admin link more prominent (font-semibold, hover:text-yellow-400).
  4. Added shadow-md to navbar for a subtle polished look.
*/