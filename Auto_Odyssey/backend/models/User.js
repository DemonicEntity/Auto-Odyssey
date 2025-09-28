// Importing mongoose to define the schema and model.
import mongoose, { mongo } from 'mongoose';

// Defining User's attributes and their data types aka schema.

/*
  User schema
  - username: friendly display name [unique (it will be required for login and will be like gamertag type thingy)]
  - email: unique identifier [Normal email used for login/signup and blah blah]
  - password: hashed password [Password self explanatory (we never return this)]
  - role: "user" or "admin" (default "user") [Role based access control suggested by Saadi Bahi]
  - timestamps: createdAt / updatedAt [Don't need to worry about this, the great mongoose will handle it for me like a good slave😊]
*/
const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        minLength: 3,
        maxLength: 25,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, 'Please use a valid email address.'],
        trim: true,
        maxLength: 50,
    },
    password: {
        type: String,
        required: true,
        minLength: 6,
        select: false, // This will ensure that the password is never returned in any query by default. (No idea why I added this but ehh will see what happens later.)
    },
    role: {
        type: String,
        enum: ['user', 'admin', 'superadmin'], // Will most likely not be implementing super admin role cuz time constraints.
        default: 'user',
    },
}, {
    timestamps: true, // This will automatically add createdAt and updatedAt fields in the schema. (Good slave mongoose😊)
});

// Creating the User model from the schema defined above.
const User = mongoose.model('User', userSchema);

// Exporting the User model so that it can be used in other parts of the application.
export default User;

/* 
Note to self: Always remember to hash the password before saving it to the database.
(Will be done in the controller using bcryptjs or argon2)
Also, implement JWT based authentication and role based access control in the routes. 
Come back to this later and research this part.
*/