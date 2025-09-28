import { useEffect, useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";
import "./Profile.css";

export default function Profile() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  // Fetch user's cars from the backend
  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }
    const fetchCars = async () => {
      try {
        const res = await API.get("/cars/user", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setCars(res.data.cars);
      } catch (error) {
        setError("⚠️ Failed to load your cars. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchCars();
  }, [token, navigate]);

  // Delete a car post by ID
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this car post?")) return;

    try {
      await API.delete(`/cars/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCars((prevCars) => prevCars.filter((car) => car._id !== id));
    } catch (error) {
      alert("Failed to delete the car post. Please try again.");
    }
  };

return (
    // ✅ Always apply the cool gradient background
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white p-6">
      
      {/* Loading state */}
      {loading && (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
          <p className="ml-3 text-blue-400">Loading your cars...</p>
        </div>
      )}

      {/* Error state */}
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
        <div className="text-center text-gray-400">
          You haven’t posted any cars yet 🚗✨
        </div>
      )}

      {/* Cars grid */}
      {!loading && !error && cars.length > 0 && (
        <>
          <h1 className="text-4xl font-extrabold mb-6 text-center bg-gradient-to-r from-yellow-400 via-yellow-200 to-yellow-500 bg-clip-text text-transparent animate-shimmer">
            My Cars
          </h1>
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
                <p className="text-sm text-gray-400">Rarity: {car.rarity}</p>
                <p
                  className={`text-sm mt-1 ${
                    car.status === "approved"
                      ? "text-green-400"
                      : car.status === "pending"
                      ? "text-yellow-400"
                      : "text-red-400"
                  }`}
                >
                  {car.status}
                </p>
                <button
                  onClick={() => handleDelete(car._id)}
                  className="mt-3 w-full bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
//     if (loading) return <p className="text-center mt-10">Loading...</p>;
//     if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

//     return (
//     <div className="max-w-5xl mx-auto px-4 py-8">
//       <h1 className="text-3xl font-bold mb-6 text-center">My Cars</h1>

//       {cars.length === 0 ? (
//         <p className="text-gray-500 text-center">
//           You haven’t posted any cars yet.
//         </p>
//       ) : (
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//           {cars.map((car) => (
//             <div
//               key={car._id}
//               className="bg-white shadow-md rounded-lg overflow-hidden border"
//             >
//               <img
//                 src={car.imageUrl} // Fixed cuz it was car.image and backend schema required imageUrl.
//                 alt={car.model}
//                 className="w-full h-40 object-cover"
//               />
//               <div className="p-4">
//                 <h2 className="font-semibold text-lg">{car.model}</h2>
//                 <p className="text-sm text-gray-600">Rarity: {car.rarity}</p>
//                 <p
//                   className={`mt-2 text-sm font-semibold ${
//                     car.status === "approved"
//                       ? "text-green-600"
//                       : car.status === "pending"
//                       ? "text-yellow-600"
//                       : "text-red-600"
//                   }`}
//                 >
//                   {car.status}
//                 </p>

//                 <button
//                   onClick={() => handleDelete(car._id)}
//                   className="mt-3 w-full bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded"
//                 >
//                   Delete
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }