
// Importing useState from React cuz it helps to manage states in functional components.
import { useState } from "react";
import { useNavigate } from "react-router-dom";
/* 
Importing custom API instace for making HTTP requests.
I had made this file earlier to centralize API configurations like base URL and headers to avoid repetition.
*/
import API from "../api/axios";
export default function Register() {
    // State to manage form data for username, email, and password.
    const [form, setForm] = useState({ username: "", email: "", password: "" });
    const [message, setMessage] = useState(""); // State to manage feedback messages.
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate(); // For redirecting after registration.
    
    // Will decide whether to add these lines later based on how I would handle loading and error states. (Basically extra work)
    // const [isError, setIsError] = useState(false); // State to track if the message is an error.
    // const [isLoading, setIsLoading] = useState(false); // State to track loading status.

    // Function to handle change in the form inputs and update the form states.
    const handleChange = (e) => {
        
        /* 
        'setForm' is used to update the form state.
        The spread operator '...' is used to copy the existing state.
        '[e.target.name]' dynamically sets the property name based on the input's name attribute.
        'e.target.value' gets the current value of the input field.
        */
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    // 'handleSubmit' function to manange form submission.
    // 'preventDefault' is used to stop the default form submission behavior.
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage(""); // For clearing the previous message.
        try {
          
            // // TEMPORARY: Add role field for admin creation
            // const payload = { ...form, role: "admin" };

            // Sending a POST request to the /auth/register endpoint with the form data.
            const res = await API.post("/auth/register", form);
             
            // If the request is successful, update the message state with a success response message.
            setMessage(res.data.message || "Registration successful! Redirecting...");

            // Redirect to login page after a short delay to show the success message.
            setTimeout(() => navigate("/login"), 1500);
        
        } catch (error) {

            // If the request fails, update the message state with an error response message.
            // 'error.response.data.message' is used to extract the error message from the response.
            // setMessage(error.response.data.message);
            setMessage(error.response?.data?.message || "Something went wrong! Please Try again."); 
        } finally {
            setLoading(false);
        }
    };

    return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white flex items-center justify-center px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-gray-800/70 backdrop-blur-md p-8 rounded-2xl shadow-xl w-full max-w-md space-y-6 border border-gray-700"
      >
        <h2 className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500">
          Register
        </h2>

        <input
          type="text"
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          className="w-full p-3 rounded-lg bg-gray-900/70 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="w-full p-3 rounded-lg bg-gray-900/70 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="w-full p-3 rounded-lg bg-gray-900/70 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500"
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
          {loading ? "Registering..." : "Register"}
        </button>

        {message && (
          <p
            className={`text-center text-sm mt-2 ${
              message.toLowerCase().includes("success")
                ? "text-green-400"
                : "text-red-400"
            }`}
          >
            {message}
          </p>
        )}
      </form>
    </div>
  );
}


// return (
        /* 
        Main container div to center the form on the screen with a dark background.
        'flex', 'items-center', and 'justify-center' are Tailwind CSS classes for centering.
        'h-screen' makes the div take the full height of the viewport.
        'bg-gray-900' gives a dark gray background color.
        'form' element to capture user input and handle submissions and styled with Tailwind CSS classes.
        'onSubmit' is used for handling form submissions.
        'handleSubmit' function is called when the form is submitted.
        'bg-white', 'p-8', 'rounded-xl', 'shadow-lg', 'w-96', and 'space-y-4' are Tailwind CSS classes for styling the form. (dont really need to know more)
        'h2' element for the form title with styling.
        'input' elements for username, email, and password with styling and event handling.
        'button' element for form submission with styling and hover effects.
        Conditional rendering to display feedback messages below the button if 'message' state is not empty.
        'text-center', 'text-sm', and 'mt-2' are Tailwind CSS classes for styling the message.
        In summary this is all just a simple registration form with a basic UI and blah blah blah.
        */