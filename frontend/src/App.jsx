/*
Default Vite + React Code 
*/

// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App
//-----------------------------------------------------------------------------------------------//

/* 
Test Code for Tailwind CSS integration (taken from Chat GPT)
*/

/*
function App() {
  return (
    <div className="flex items-center justify-center h-screen bg-gray-900 text-white">
      <h1 className="text-4xl font-bold">
        🚗 Auto Odyssey Frontend with Tailwind ✅
      </h1>
    </div>
  )
}

export default App
*/
//-----------------------------------------------------------------------------------------------//

// Final Code with React Router and Protected Routes
// Importing necessary modules from react-router-dom for routing.
// Also importing the Register and Login components for their respective routes.
// Importing the ProtectedRoute component to protect certain routes from unauthenticated access.

// ---------------------------------------------------------------------------------------------//

// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import CarFeed from "./pages/CarFeed";
// import Register from "./pages/Register";
// import Login from "./pages/Login";
// import ProtectedRoute from "./components/ProtectedRoute";

// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<CarFeed />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/login" element={<Login />} />

//         {/* ✅ Protected Route */}
//         <Route
//           path="/"
//           element={
//             <ProtectedRoute>
//               <div className="flex items-center justify-center h-screen bg-gray-900 text-white">
//                 <h1 className="text-4xl font-bold">
//                   🚗 Auto Odyssey Frontend with Tailwind ✅
//                 </h1>
//               </div>
//             </ProtectedRoute>
//           }
//         />
//       </Routes>
//     </Router>
//   );
// }

// export default App;
//-----------------------------------------------------------------------------------------------//

// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// // Importing all the pages and components for display and routing
// import CarFeed from "./pages/CarFeed";
// import CarForm from "./pages/CarForm";
// import Profile from "./pages/Profile";
// import AdminDashboard from "./pages/AdminDashboard";
// import Register from "./pages/Register";
// import Login from "./pages/Login";
// import ProtectedRoute from "./components/ProtectedRoute";
// import Navbar from "./components/Navbar";



// function App() {
//   return (
//     <Router>
//       {/* Navbar will always be shown */}
//       <Navbar />

//       <Routes>
//         {/* Public Routes */}
//         <Route path="/" element={<CarFeed />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/login" element={<Login />} />

//         {/* Protected Routes */}
//         <Route
//           path="/admin"
//           element={
//             <ProtectedRoute adminOnly>
//               <AdminDashboard />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/profile"
//           element={
//             <ProtectedRoute>
//               <Profile />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/post-car"
//           element={
//             <ProtectedRoute>
//               <CarForm />
//             </ProtectedRoute>
//           }
//         />
        
//         {/* Catch-all route */}
//         <Route path="*" element={<Navigate to="/" />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;

//-----------------------------------------------------------------------------------------------//
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Importing all the pages and components for display and routing
import Homepage from "./pages/Homepage";   // ✅ new file
import CarFeed from "./pages/CarFeed";
import CarForm from "./pages/CarForm";
import Profile from "./pages/Profile";
import AdminDashboard from "./pages/AdminDashboard";
import Register from "./pages/Register";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";

function App() {
  return (
    <Router>
      {/* Navbar will always be shown */}
      <Navbar />

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Homepage />} />         {/* ✅ New homepage */}
        <Route path="/feed" element={<CarFeed />} />      {/* ✅ Feed moved here */}
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        {/* Protected Routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute adminOnly>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/post-car"
          element={
            <ProtectedRoute>
              <CarForm />
            </ProtectedRoute>
          }
        />

        {/* Catch-all route */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
//-----------------------------------------------------------------------------------------------//