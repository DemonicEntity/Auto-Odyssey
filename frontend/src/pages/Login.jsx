
// Importing useState from React cuz it helps to manage states in functional components.
import { useState } from "react";

// Importing useLocation from react-router-dom to access the current location object.
import { useLocation } from "react-router-dom";

// Importing useNavigate from react-router-dom to programmatically navigate between routes.
import { useNavigate } from "react-router-dom";
/* 
Importing custom API instace for making HTTP requests.
I had made this file earlier to centralize API configurations like base URL and headers to avoid repetition.
*/
import API from "../api/axios";

// Importing useAuth from AuthContext to manage authentication state across the app.
import { useAuth } from "../context/AuthContext";

export default function Login() {
    // State to manage form data for username, email, and password.
    const [form, setForm] = useState({ email: "", password: "" });
    const [message, setMessage] = useState(""); // State to manage feedback messages.
    const [loading, setLoading] = useState(false);

    const { login } = useAuth(); // Destructuring login function from useAuth context.
    const location = useLocation(); // To access the current location object.
    const navigate = useNavigate(); // For redirecting after login.
    const from = location.state?.from?.pathname || "/"; // To redirect after login.
    
    // Function to handle change in the form inputs and update the form states.
    const handleChange = (e) => {
      setForm({ ...form, [e.target.name]: e.target.value });
    };

    // 'handleSubmit' function to manange form submission.
    // 'preventDefault' is used to stop the default form submission behavior.
    const handleSubmit = async (e) => {
      e.preventDefault();
      setLoading(true);
      setMessage(""); // For clearing the previous message.

      try {

          // Sending a POST request to the /auth/register endpoint with the form data.
          const res = await API.post("/auth/login", form);
          login (res.data.user, res.data.token);

          // If the request is successful, update the message state with a success response message.
          setMessage("Login Successful! 🥳🥳 Redirecting ...");

          // Adding a delay before redirecting to give users time to read the success message.
          setTimeout(() => navigate(from, { replace: true }), 1200); // Redirects to intended page or home

          // window.location.href = "/"; // Redirect to home page after successful login
      } catch (error) {
        setMessage(
          error.response?.data?.message || error.message || "Invalid Credentials! Please Try again."); 
      
      // If the request fails, update the message state with an error response message.
      // 'error.response.data.message' is used to extract the error message from the response.
      // setMessage(error.response.data.message);
        
      } finally {
          setLoading(false);
      }
    };

    // Same thing as in the Register component but with different fields and a different endpoint.
    return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white flex items-center justify-center px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-gray-800/70 backdrop-blur-md p-8 rounded-2xl shadow-xl w-full max-w-md space-y-6 border border-gray-700"
      >
        <h2 className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500">
          Login
        </h2>

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="w-full p-3 rounded-lg bg-gray-900/70 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="w-full p-3 rounded-lg bg-gray-900/70 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
          required
        />

        <button
          type="submit"
          disabled={loading}
          className={`w-full py-3 rounded-lg font-semibold shadow-md transition-all duration-300 ${
            loading
              ? "bg-gray-600 cursor-not-allowed"
              : "bg-gradient-to-r from-cyan-500 to-purple-500 hover:opacity-90"
          }`}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        {message && (
          <p
            className={`text-center text-sm mt-2 ${
              message.includes("Successful") ? "text-green-400" : "text-red-400"
            }`}
          >
            {message}
          </p>
        )}
      </form>
    </div>
  );
}