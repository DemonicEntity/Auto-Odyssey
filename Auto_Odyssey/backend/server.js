// ------------------------------ server.js ------------------------------ //

// This is the main entry point of the backend server application.
// It sets up the Express server, connects to MongoDB, and defines routes for handling requests.

// Importing the auth routes to handle authentication-related requests.
import authRoutes from "./routes/auth.js";

// Importing express for handling server and routes.
// Using express library cuz it makes it easier to create a server and I don't have to write all the raw http code myself. 
import express from "express";

// Importing dotenv to manage environment variables.
import dotenv from "dotenv";

// Importing cors to handle cross-origin requests when frontend and backend are on different domains/ports.
import cors from "cors";

// Importing mongoose to connect to MongoDB
import mongoose from "mongoose";

// Importing car routes to handle car-related requests.
import carRoutes from "./routes/cars.js";

// Load environment variables from .env file
dotenv.config();

// Calling the express function and assigning it to a variable called app. Will be using it to define routes and shit.
const app = express();

// 
app.use(cors());

// Middleware to parse JSON bodies 
// What this means is that the Middleware refers to functions that can process a request sent to the server 
// and then send a response back to the client.
app.use(express.json());

// Use the auth routes for any request starting with /api/auth
app.use("/api/auth", authRoutes);
app.use("/api/cars", carRoutes);

// Creating a simple test route.
// This is a route handler. It's a function that will be called when a request is made by the client to the server.
// The first parameter "/" is the path of the route.
// The second parameter "req" is a request object that contains information about the request made by the client.
// The third parameter "res" is a response object that sends data back to the user/client.
app.get("/", (req, res) => {

    // This is a response message.
  res.send("Auto Odyssey Backend Running 🚀");
});

// MongoDB connection
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ MongoDB connected...");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1); // Exit if DB connection fails
  }
};

// Just setting a port for the server to run on. (locally) 
const PORT = process.env.PORT || 5000;

// Start server only after DB connects
connectDB().then(() => {
  // .listen starts the server and then the server makes a request on the specified port.
app.listen(PORT, () => {
    // This is also a confirmation message that the server is up and running successfully.
    console.log(`Server running on port ${PORT}`);
    });
});

// --------------------------------------------------------------------  //