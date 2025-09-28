// Importing useState from React cuz it helps to manage states in functional components.
import { useState } from "react";
import API from "../api/axios";


export default function CarForm() {

    const [model, setModel] = useState("");
    const [imageUrl, setImageUrl] = useState("");
    const [rarity, setRarity] = useState("common");
    const [message, setMessage] = useState("");  // State to manage feedback messages.
    const [loading, setLoading] = useState(false); // State to manage loading state.
    

    // Function to handle the change in the form inputs and update the form states, and 
    // also to clear the message state when the user starts typing.
    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Validations
        if (!model.trim()) {
          setMessage(" ❌❌ Please provide a car model genius >:( ");
          return;
        }

        if (!imageUrl.trim()) {
          setMessage("⚠️ Please provide an image URL for the car.");
          return;
        }
        
        try {
            const token = localStorage.getItem("token");
            if (!token) {
                setMessage("❌❌ You must be logged in to post a car dum dum >:( ");
                return;
            }

            setLoading(true);
        
            // Sending a POST request to the /cars endpoint with the form data.
            // Also including the Authorization header with the bearer token for authentication.
            const res = await API.post(
                "/cars", 
                { model, imageUrl, rarity }, 
                { headers: { Authorization: `Bearer ${token}` } }
            );

            // If request is succesful, updating the message state with a success response message.
            setMessage(res.data.message || "Car posted Successfully! 🎉");
            setModel("");
            setImageUrl("");
            setRarity("common");
    
        } catch (error) {
            console.error(error);
            setMessage(error.response.data.message || "Failed to sumbit the post. Something went wrong! Please Try again. 😞");

        } finally {
          setLoading(false); // Stop loading!
    }
    };

    // const rarityTiers = [
    //   "Common",
    //   "Uncommon",
    //   "Rare",
    //   "Epic",
    //   "Legendary",
    //   "Mythic",
    //   "Godlike",
    //   "Ultimate",
    //   "One-of-One",
    //   "Holy Grail",
    //   "Unobtainable" 
    // ];

    return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white flex items-center justify-center p-6">
      <div className="w-full max-w-lg bg-gray-800 shadow-lg rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-4 text-center">Post a Car</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Car Model"
            value={model}
            onChange={(e) => setModel(e.target.value)}
            className="w-full p-3 rounded bg-gray-900 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <input
            type="text"
            placeholder="Image URL"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            className="w-full p-3 rounded bg-gray-900 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          {imageUrl && (
            <img
              src={imageUrl}
              alt="Preview"
              className="mt-2 h-40 w-full object-cover rounded border border-gray-700"
            />
          )}

          <select
            value={rarity}
            onChange={(e) => setRarity(e.target.value)}
            className="w-full p-3 rounded bg-gray-900 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          >
            <option value="common">🚗 Common</option>
            <option value="uncommon">🔹 Uncommon</option>
            <option value="rare">✨ Rare</option>
            <option value="epic">🌟 Epic</option>
            <option value="legendary">🔥 Legendary</option>
            <option value="mythic">💫 Mythic</option>
            <option value="godlike">⚡ Godlike</option>
            <option value="ultimate">🏆 Ultimate</option>
            <option value="one-of-one">💎 One-of-One</option>
            <option value="holy grail">🙏 Holy Grail</option>
            <option value="unobtainable">🚫 Unobtainable</option>
          </select>

          <button
            type="submit"
            disabled={loading}
            className={`w-full p-3 rounded font-semibold ${
              loading
                ? "bg-gray-600 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {loading ? "Submitting..." : "Submit Car"}
          </button>
        </form>

        {message && (
          <p
            className={`mt-4 text-center font-medium ${
              message.startsWith("❌")
                ? "text-red-400"
                : message.startsWith("⚠️")
                ? "text-yellow-400"
                : "text-green-400"
            }`}
          >
            {message}
          </p>
        )}
      </div>
    </div>
  );
}

//     return (
//     <div className="p-6 max-w-lg mx-auto bg-white shadow rounded-lg">
//       <h2 className="text-xl font-bold mb-4">Post a Car</h2>
//       <form onSubmit={handleSubmit} className="space-y-4">
//         <input
//           type="text"
//           placeholder="Car Model"
//           value={model}
//           onChange={(e) => setModel(e.target.value)}
//           className="w-full p-2 border rounded"
//           required
//         />

//         <input
//           type="text"
//           placeholder="Image URL"
//           value={imageUrl}
//           onChange={(e) => setImageUrl(e.target.value)}
//           className="w-full p-2 border rounded"
//           required
//         />

//         {/* ✅ Live image preview */}
//         {imageUrl && (
//           <img
//             src={imageUrl}
//             alt="Preview"
//             className="mt-2 h-32 w-full object-cover rounded border"
//           />
//         )}

//         {/* ✅ Emoji dropdown for rarity */}
//         <select
//           value={rarity}
//           onChange={(e) => setRarity(e.target.value)}
//           className="w-full p-2 border rounded"
//         >
//           <option value="common">🚗 Common</option>
//           <option value="rare">✨ Rare</option>
//           <option value="legendary">🔥 Legendary</option>
//         </select>

//         {/* ✅ Loading-aware button */}
//         <button
//           type="submit"
//           disabled={loading}
//           className={`w-full p-2 rounded text-white ${
//             loading
//               ? "bg-gray-400 cursor-not-allowed"
//               : "bg-blue-600 hover:bg-blue-700"
//           }`}
//         >
//           {loading ? "Submitting..." : "Submit Car"}
//         </button>
//       </form>

//       {/* ✅ Styled feedback message */}
//       {message && (
//         <p
//           className={`mt-4 text-center font-medium ${
//             message.startsWith("❌")
//               ? "text-red-500"
//               : message.startsWith("⚠️")
//               ? "text-yellow-500"
//               : "text-green-600"
//           }`}
//         >
//           {message}
//         </p>
//       )}
//     </div>
//   );
// };