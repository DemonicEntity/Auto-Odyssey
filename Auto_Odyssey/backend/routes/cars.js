import express from "express";
import Car from "../models/Car.js";
// import User from "../models/User.js"; // Importing the User model to fetch user details.
import authMiddleware from "../middleware/authMiddleware.js"; // Middleware to protect routes.
import adminMiddleware from "../middleware/adminMiddleware.js"; // Middleware to allow only admin users.

// Creating a router for car-related routes.
const router = express.Router();

/// ----------------------------------------------------------------------------------- ///

/*
POST /api/cars
  - Create a new car post
  - Protected: user must be logged in
  - Body: { model, imageUrl, rarity }
  - postedBy comes from req.user
  - status defaults to "pending"
*/

router.post("/", authMiddleware, async (req, res) => {
    try {
        const { model, imageUrl, rarity } = req.body;

        // Basic validation for car model
        if (!model) return res.status(400).json({ message: "Car model is required."});
        if (model.length < 2 || model.length > 150) {
            return res.status(400).json({ message: "Model name of vehicles must be between 2 and 150 characters."});
        }

        // Creating a new car instance with the provided data.
        const newCar = new Car({
            model,
            imageUrl: imageUrl || undefined || "",      // If imageUrl is not provided, it will use the default from the schema.
            rarity: rarity || undefined || "common",    // If rarity is not provided, it will default to "common".
            postedBy: req.user._id,                     // Getting the user ID from the auth middleware.
            status: req.user.role === "admin" ? "approved" : "pending",
            //status: "pending",                        // status will default to "pending" as per the schema.
        });

        // Saving the new car to the database.
        await newCar.save();

        // Sending a success response with the created car data.
        res.status(201).json({ message: "Car post created successfully and is pending approval.", car: newCar });
        // res.status(201).json({car: newCar});
    
    // Catching any error that occurs during the process.
    } catch (error) {
        console.error("Error creating car post:", error);
        res.status(500).json({ message: "Server error. Please try again later."});    
    }
});

/// ----------------------------------------------------------------------------------- ///

/*
GET /api/cars
  - Public feed: only approved cars
*/

// 1. Get all approved cars (Public feed)
router.get("/", async (req, res) => {
    try {
        const approvedCars = await Car.find({ status: "approved" })
            // Populating the postedBy field to get user details (like username) who posted the car.
            .populate("postedBy", "username")

            // Sorting by the most recent posts first.
            .sort({ createdAt: -1 });

        res.status(200).json({ cars: approvedCars });
        // res.json({ cars: approvedCars });
    
    } catch (error) {
        console.error("Error fetching approved cars:", error);
        res.status(500).json({ message: "Server error. Please try again later."});
    }

});

// ----------------------------------- //

/*
GET /api/cars/pending
 - Admin only: list pending posts
*/

// 2. Get all pending cars (Admin only)
router.get("/pending", authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const pendingCars = await Car.find({ status: "pending" }).populate("postedBy", "username email").sort({ createdAt: -1});
        res.status(200).json({ cars: pendingCars });
        // res.json({ pending });

    } catch (error) {
        console.error("Error fetching pending cars:", error);
        res.status(500).json({ message: "Server error. Please try again later."});
    }
});

// ----------------------------------- //

/**
PUT /api/cars/:id/approve
 - Admin only: approve or reject
 - Body: { status: "approved" } or { status: "rejected" }
*/

// 3. Approve or reject a car post (Admin only)
router.put("/:id/approve", authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        // Validate status
        if (!["approved", "rejected"].includes(status)) {
            return res.status(400).json({ message: "Invalid status! \n Status must be either 'approved' or 'rejected'."});
        }

        // Find car by Id: 
        const car = await Car.findById(id);
        if (!car) return res.status(404).json({ message: "Car post not found >_<"});

        // Update the status of the car post.
        car.status = status;
        await car.save();
        res.status(200).json({ message: `Car post has been ${status}.`, car });

    } catch (error) {
        console.error("Error updating car status:", error);
        res.status(500).json({ message: "Server error. Please try again later."});
    }
});

/// ----------------------------------------------------------------------------------- ///

/**
DELETE /api/cars/:id
 - Owner or admin can delete a post
*/

router.delete("/:id", authMiddleware, async (req, res) => {
    try {
        const { id } = req.params;
        const car = await Car.findById(id);
        if (!car) return res.status(404).json({ message: "Car post not found >_<"});

        // Check if the user is the owner of the post or an admin.
        if (car.postedBy.toString() !== req.user._id.toString() && req.user.role !== "admin") {
            return res.status(403).json({ message: "You are not authorized to delete this post peasant!"});
        }
        await car.deleteOne();
        res.status(200).json({ message: "Car post deleted successfully."});
        // res.json({ message: "Car post deleted successfully."});

    } catch (error) {
        console.error("Error deleting car post:", error);
        res.status(500).json({ message: "Server error. Please try again later."});

    }
});

/// ----------------------------------------------------------------------------------- ///

/*
GET /api/cars/mine as thing as the one implemented rn 
GET /api/cars/user
 - Fetch all cars posted by the logged-in user
*/
router.get("/user", authMiddleware, async (req, res) => {
  try {
    const userCars = await Car.find({ postedBy: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json({ cars: userCars });
  } catch (error) {
    console.error("Error fetching user's cars:", error);
    res.status(500).json({ message: "Server error. Please try again later." });
  }
});


/// ----------------------------------------------------------------------------------- ///

/**
 * PUT /api/cars/:id/like
 * - Logged-in users can like or unlike a car post
 * - Returns the updated likes count
 */
router.put("/:id/like", authMiddleware, async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) return res.status(404).json({ message: "Car not found" });

    const userId = req.user._id;

    if (car.likes.includes(userId)) {
      // Unlike if already liked
      car.likes = car.likes.filter(id => id.toString() !== userId.toString());
    } else {
      // Add like
      car.likes.push(userId);
    }

    await car.save();
    res.status(200).json({ likes: car.likes.length });
  } catch (error) {
    console.error("Error toggling like:", error);
    res.status(500).json({ message: "Server error" });
  }
});

//// --------------------------------------------------------------------------------------------- ////

// Exporting the router to be used in the main application.
export default router;

/*
Protected routes:

POST /api/cars → uses authMiddleware.

1. GET /api/cars/pending → uses authMiddleware + adminMiddleware.
2. PUT /api/cars/:id/approve → uses authMiddleware + adminMiddleware.
3. DELETE /api/cars/:id → uses authMiddleware and checks owner/admin.
4. GET /api/cars/user → uses authMiddleware to fetch cars for the logged-in user.


Public feed → GET /api/cars fetches only approved cars, sorted newest first, with populated usernames.
Status validation on approval: only "approved" or "rejected" are accepted.
Owner/Admin delete check → correctly compares car.postedBy to req.user._id.
Defaults (status = "pending", fallback rarity, fallback imageUrl).

*/
