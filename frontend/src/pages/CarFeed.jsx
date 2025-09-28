// Importing useState from React cuz it helps to manage states in functional components.
import React, { useEffect, useState } from "react";

/* 
Importing custom API instace for making HTTP requests.
I had made this file earlier to centralize API configurations like base URL and headers to avoid repetition.
*/
import API from "../api/axios";

// CarFeed component to display a list of cars fetched from the backend API.
export default function CarFeed() {

    // // State to manage Cars states.
    const [cars, setCars] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Define all rarity tiers and their colors
    const rarityColors = {
      Common: "text-gray-300",
      Uncommon: "text-green-400",
      Rare: "text-blue-400",
      Epic: "text-purple-400",
      Legendary: "text-yellow-400",
      Mythic: "text-pink-400",
      Godlike: "text-red-500",
      Ultimate: "text-orange-400",
      "One-of-One": "text-indigo-400",
      "Holy Grail": "text-teal-400",
      Unobtainable: "text-white",
    };
    
    // Fetch cars from API
  useEffect(() => {
    API.get("/cars")
      .then((res) => {
        // Add a "likes" property to each car for local state
        const carsWithLikes = res.data.cars.map((car) => ({
          ...car,
          likes: car.likes.length, // get actual likes from backend
        }));

        setCars(carsWithLikes);
        setLoading(false);
      })
      .catch(() => {
        setError("⚠️ Failed to fetch cars. Please try again later.");
        setLoading(false);
      });
  }, []);

  const handleLike = async (id) => {
  try {
    const token = localStorage.getItem("token");
    const res = await API.put(`/cars/${id}/like`, {}, {
      headers: { Authorization: `Bearer ${token}` },
    });

    // Update the likes in local state
    setCars((prevCars) =>
      prevCars.map((car) =>
        car._id === id ? { ...car, likes: res.data.likes } : car
      )
    );
  } catch (err) {
    console.error("Error liking car:", err);
  }
};

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white p-6">
      {/* Loading */}
      {loading && (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
          <p className="ml-3 text-blue-400">Loading cars...</p>
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div className="text-center">
          <p className="text-red-500 font-semibold">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-3 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
          >
            Retry
          </button>
        </div>
      )}

      {/* No cars */}
      {!loading && !error && cars.length === 0 && (
        <div className="text-center text-gray-400">No cars available yet 🚗✨</div>
      )}

      {/* Cars grid */}
      {!loading && !error && cars.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {cars.map((car) => (
            <div
              key={car._id}
              className="bg-gray-800 shadow rounded-lg p-4 transition hover:shadow-lg"
            >
              <img
                src={car.imageUrl}
                alt={car.model}
                className="w-full h-40 object-cover rounded"
              />
              <h2 className="mt-2 text-lg font-semibold">{car.model}</h2>

              <p className={`text-sm ${rarityColors[car.rarity] || "text-white"}`}>
                Rarity: {car.rarity}
              </p>

              <p className="text-sm text-gray-400">
                Owner: {car.postedBy?.username || "Unknown"}
              </p>

              <p
                className={`text-sm mt-1 ${
                  car.status === "approved"
                    ? "text-green-400"
                    : car.status === "pending"
                    ? "text-yellow-400"
                    : "text-red-400"
                }`}
              >
                Status: {car.status}
              </p>

              <div className="mt-2 flex items-center justify-between">
                <button
                  onClick={() => handleLike(car._id)}
                  className="px-3 py-1 bg-blue-500 hover:bg-blue-600 rounded text-white text-sm"
                >
                  ❤️ Like
                </button>
                <span className="text-sm text-gray-300">{car.likes} likes</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

//     if (loading) {
//     return (
//       <div className="flex justify-center items-center h-64">
//         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
//         <p className="ml-3 text-blue-500">Loading cars...</p>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="p-6 text-center">
//         <p className="text-red-500 font-semibold">{error}</p>
//         <button
//           onClick={() => window.location.reload()}
//           className="mt-3 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
//         >
//           Retry
//         </button>
//       </div>
//     );
//   }

//   if (cars.length === 0) {
//     return (
//       <div className="p-6 text-center text-gray-500">
//         No cars available yet 🚗✨
//       </div>
//     );
//   }

//   return (
//     <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//       {cars.map((car) => (
//         <div
//           key={car._id}
//           className="bg-white shadow rounded-lg p-4 transition hover:shadow-lg"
//         >
//           <img
//             src={car.imageUrl}
//             alt={car.model}
//             className="w-full h-40 object-cover rounded"
//           />
//           <h2 className="mt-2 text-lg font-semibold">{car.model}</h2>
//           <p className="text-sm text-gray-600">Rarity: {car.rarity}</p>
//           <p className="text-sm text-gray-600">
//             Owner: {car.postedBy?.username || "Unknown"}
//           </p>
//           <p
//             className={`text-sm mt-1 ${
//               car.status === "approved"
//                 ? "text-green-600"
//                 : "text-yellow-600"
//             }`}
//           >
//             Status: {car.status}
//           </p>
//         </div>
//       ))}
//     </div>
//   );
// }
////////
//     if (loading) return <p className="p-6">Loading cars...</p>;
//     if (error) return <p className="p-6 text-red-500">{error}</p>;

//     return (
//         <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//       {cars.map((car) => (
//         <div key={car._id} className="bg-white shadow rounded-lg p-4">
//           <img
//             src={car.imageUrl} // ✅ fixed
//             alt={car.model}
//             className="w-full h-40 object-cover rounded"
//           />
//           <h2 className="mt-2 text-lg font-semibold">{car.model}</h2>
//           <p className="text-sm text-gray-600">Rarity: {car.rarity}</p>
//           <p className="text-sm text-gray-600">
//             Owner: {car.postedBy?.username || "Unknown"}
//           </p>
//           <p
//             className={`text-sm mt-1 ${
//               car.status === "approved" ? "text-green-600" : "text-yellow-600"
//             }`}
//           >
//             Status: {car.status}
//           </p>
//         </div>
//       ))}
//     </div>
//   );
// }