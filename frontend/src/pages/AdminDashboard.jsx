import { useEffect, useState } from "react";
import API from "../api/axios";

export default function AdminDashboard() {
    const [cars, setCars] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch pending car posts from the backend
    useEffect(() => {
        const token = localStorage.getItem("token");
        const fetchPending = async () => {
            try {
              setLoading(true);  
              const res = await API.get("/cars/pending", {
                headers: { Authorization: `Bearer ${token}` },
              });
              setCars(res.data.cars);
            } catch (error) {
              console.error("Failed to load pending cars: ", error);
              setError("⚠️ Failed to load pending cars. Please try again later.");
            } finally {
              setLoading(false);
            }
        };

        fetchPending();
    }, []);

    // Approve or reject a car post.
    const handleAction = async (id, status) => {
        const token = localStorage.getItem("token");

        if (status === "rejected") {
          const confirm = window.confirm("Are you sure you want to reject this car post? This action cannot be undone.");
          if (!confirm) return;
        }

        try {
            const res = await API.put(`/cars/${id}/approve`,
                { status },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            // Remove the UI after action.
            setCars((prev) => prev.filter((car) => car._id !== id));
            
            alert(res.data.message || `Car ${status}!` );

        } catch (error) {
            console.error("Action failed ==> Error updating car status:", error);
            alert("❌ Action failed. Please Try again.");
        }
    };

    return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">
        Admin Dashboard 🚦
      </h1>

      {/* Loading state */}
      {loading && (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
          <p className="ml-3 text-blue-400">Loading pending cars...</p>
        </div>
      )}

      {/* Error message */}
      {error && <p className="text-red-400 text-center">{error}</p>}

      {/* Car list */}
      {!loading && !error && (
        <>
          {cars.length === 0 ? (
            <p className="text-gray-400 text-center">No pending cars 🎉</p>
          ) : (
            <div className="grid gap-4">
              {cars.map((car) => (
                <div
                  key={car._id}
                  className="bg-gray-800 border border-gray-700 p-4 rounded-lg shadow-md flex flex-col md:flex-row justify-between items-center"
                >
                  <div className="flex items-center gap-4">
                    {car.imageUrl && (
                      <img
                        src={car.imageUrl}
                        alt={car.model}
                        className="h-20 w-32 object-cover rounded border border-gray-700"
                      />
                    )}
                    <div>
                      <h2 className="font-semibold text-lg">{car.model}</h2>
                      <p className="text-gray-400">
                        Posted by: {car.postedBy?.username || "Unknown"}
                      </p>
                      <p className="mt-1">
                        Rarity:{" "}
                        <span
                          className={`font-semibold ${
                            car.rarity === "legendary"
                              ? "text-red-400"
                              : car.rarity === "rare"
                              ? "text-yellow-400"
                              : "text-gray-300"
                          }`}
                        >
                          {car.rarity}
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="space-x-2 mt-4 md:mt-0">
                    <button
                      onClick={() => handleAction(car._id, "approved")}
                      className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleAction(car._id, "rejected")}
                      className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                    >
                      Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
    
//     return (
//     <div className="p-4">
//       <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>

//       {/* Loading state */}
//       {loading && <p>⏳ Loading pending cars...</p>}

//       {/* Error message */}
//       {error && <p className="text-red-500">{error}</p>}

//       {/* Car list */}
//       {!loading && !error && (
//         <>
//           {cars.length === 0 ? (
//             <p>No pending cars 🎉</p>
//           ) : (
//             <div className="grid gap-4">
//               {cars.map((car) => (
//                 <div
//                   key={car._id}
//                   className="border p-4 rounded shadow-md flex flex-col md:flex-row justify-between items-center"
//                 >
//                   <div className="flex items-center gap-4">
//                     {/* Car image */}
//                     {car.imageUrl && (
//                       <img
//                         src={car.imageUrl}
//                         alt={car.model}
//                         className="h-20 w-32 object-cover rounded border"
//                       />
//                     )}
//                     <div>
//                       <h2 className="font-semibold text-lg">{car.model}</h2>
//                       <p className="text-gray-600">
//                         Posted by: {car.postedBy?.username || "Unknown"}
//                       </p>
//                       <p className="mt-1">
//                         Rarity:{" "}
//                         <span
//                           className={`font-semibold ${
//                             car.rarity === "legendary"
//                               ? "text-red-500"
//                               : car.rarity === "rare"
//                               ? "text-yellow-600"
//                               : "text-gray-700"
//                           }`}
//                         >
//                           {car.rarity}
//                         </span>
//                       </p>
//                     </div>
//                   </div>

//                   {/* Approve / Reject buttons */}
//                   <div className="space-x-2 mt-4 md:mt-0">
//                     <button
//                       onClick={() => handleAction(car._id, "approved")}
//                       className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
//                     >
//                       Approve
//                     </button>
//                     <button
//                       onClick={() => handleAction(car._id, "rejected")}
//                       className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
//                     >
//                       Reject
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </>
//       )}
//     </div>
//   );
// }