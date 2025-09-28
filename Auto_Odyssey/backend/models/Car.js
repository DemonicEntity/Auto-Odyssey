// Importing mongoose to define the schema and model.
import mongoose, { mongo } from 'mongoose';

// Defining Car's attributes and their data types aka schema.

/*
  Car schema
  - model: string (e.g., "Porsche 911 GT3" (one of my favs))
  - imageUrl: string (a link; that can be later change to file-upload (extra features for later.))
  - rarity: small enum (change values to whatever I decide later.)
  - postedBy: reference to User who posted (Like mentioning the User/ Creaditing the User with prolly @username or something.)
  - status: pending | approved | rejected (default: pending)
  - timestamps: createdAt / updatedAt
*/
const carSchema = new mongoose.Schema({
    model: {
        type: String,
        required: true,
        trim: true, // To remove any leading or trailing whitespace. (Maybe needed maybe not or as I like to call it Jaybe Not 🤪)
        minLength: 2,
        maxLength: 150,
    },
    imageUrl: {
        type: String,
        required: true,
        default: 'https://via.placeholder.com/150', // Placeholder image URL (Will be changed to file upload later.)
        match: [/^https?:\/\/.+\.(jpg|jpeg|png|webp|avif|gif|svg)$/, 'Please use a valid image URL.'], // Simple regex to validate image URLs.
        // default: "", Normal option cuz experimenting right now will decide later which ones to keep.
    },
    rarity: {
        type: String,
        enum: ['common', 'uncommon', 'rare', 'epic', 'legendary', 'mythic', 'godlike', 'ultimate', 'one-of-one', 'holy grail', 'unobtainable'],
        default: 'common',
    },
    postedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', // Ref ==> Reference to the User model to credit the user who posted the car.
        required: true,
    },
    status: {
        type: String,
        enum: ['pending', 'approved', 'rejected'],
        default: 'pending',
    },
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
}, {
    timestamps: true, // This will automatically add createdAt and updatedAt fields in the schema. (Good slave mongoose😊)
});

// Creating the Car model from the schema defined above.
const Car = mongoose.model('Car', carSchema);

// Exporting the Car model so that it can be used in other parts of the application.
export default Car;