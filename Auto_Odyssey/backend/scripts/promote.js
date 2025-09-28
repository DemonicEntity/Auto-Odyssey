// Script to promote a user to admin by email for testing purposes.
import mongoose from "mongoose";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import User from "../models/User.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, "../.env") });

const run = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const email = "daniyal@example.com"; // Can change the email to whatever user I would want to promote (for testing purposes)
    const user = await User.findOne({ email }); // Finding user by email in the database.

    // If user not found, log message and exit.
    if (!user) {
        console.log("The specified User was not found!");
        process.exit(1);
    }

    // Promote user to admin and save changes.
    user.role = "admin";
    await user.save();
    console.log("✅ Promoted specified user to admin:", user.email);
    
    // Exit the process after completion.
    process.exit(0);

  } catch (error) {
    console.error("❌ Error:", error);
    process.exit(1);    // Exit with failure code if there's an error.
  }
};

run();
