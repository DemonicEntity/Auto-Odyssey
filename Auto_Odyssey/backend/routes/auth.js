import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";   // Importing the User model created in models/User.js

// Importing express to create the router for auth routes.
const router = express.Router();

// Register Route.
// Registering a new user.
router.post("/register", async (req, res) => {
    try {
        const { username, email, password } = req.body;
    
        // 1. Check if the email already exists.
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "Email already registered!" });
        }

        // 2. Check if the email already exists.
        const existingUsername = await User.findOne({ username });
        if (existingUsername) {
            return res.status(400).json({ message: "Username already taken!" });
        }
        
        // 3. Hash the password before saving it to the database.
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // 4. Creating a new user instance with the hashed passwordk.
        const newUser = new User({
            username,
            email,
            password: hashedPassword,
            role: "user" // Default role is "user". Admin role can be set manually in the database.
        });
        // 5. Save the new user to the database.
        await newUser.save();
        
        // Status 201 means something is created successfully.
        res.status(201).json({ message: "User registered successfully!🥳🥳",
            
            // Sending back some user info (excluding password).
            user: {
                id: newUser._id,
                username: newUser.username,
                email: newUser.email,
                role: newUser.role
            }
        });
    
    // Catching any error that occurs during the process.
    } catch (error) {

        // Logging the error to the console for debugging purposes.
        console.error("Error during user registration:", error);
        res.status(500).json({ message: "Server error. Please try again later."});
    }
});

// --------------------------------------------------------------------  //
// Login Route.
// Logging in an existing user.
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Checking if the user exists.
        const user = await User.findOne ({ email }).select("+password"); 
        // We need to select the password field explicitly cuz in the User model we set select: false for password field.

        if (!user) {

            // If the user does not exist, return an error.
            // Status 400 means bad request.
            return res.status(400).json({ message: "❌ Invalid Credentials! 😞"});
        }

        // 2. Comparing the provided password with the hashed password in the database.
        const isMatch = await bcrypt.compare(password, user.password);
        
        if (!isMatch) {

            // If the passwords do not match, return an error.
            // Status 400 means bad request.
            return res.status(400).json({ message: "❌ Invalid Credentials! 😞"});
        } 

        // 3. If the credentials are valid, create a JWT token.

        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET is not defined in the environment variables/ .env file.");
        }

        // Signing the JWT token with user id and role as payload.
        const token = jwt.sign(
            { id: user._id, username: user.username, role: user.role }, // Including user id and role in the token payload. 
        
            // Using process.env.JWT_SECRET to access the secret key from environment variables.
            process.env.JWT_SECRET,
            { expiresIn: "1d" } // Token expires in 1 day.
        );

        // 4. Sending the token to the client.
        res.json({ 
            token,
            user: {
                id: user._id,
                username: user.username,
                role: user.role},
        });
    } catch (error) {
        console.error("Error during user login:", error);
        res.status(500).json({ message: "Server error. Please try again later."});

    }
});

export default router;



// --------------------------------------------------------------------  //
// ------------------------------ auth.js ------------------------------ //
/* This file defines the authentication routes for user registration and login. 

----------------------Register Route----------------------

Checks if user already exists.
Hashes password with bcrypt.
Saves user with default role: "user".
Responds with success.

----------------------Login Route----------------------

Verifies email exists.
Compares password properly with bcrypt.compare().
Checks for process.env.JWT_SECRET.
Signs a JWT with id and role
Returns token + user info.
Error handling is in place (try/catch + logging).

*/