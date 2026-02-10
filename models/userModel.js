import mongoose from "mongoose";
import bycrypt from 'bcrypt'

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required']
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        lowercase: true
    },
    password: {
        type: String,
        required: [true, 'Password is required'],
        minLength: 6
    },
    avatar: {
        type: String,
        default: ""
    },
    resetPasswordToken: String,
    resetPasswordTokenExpires: Date,

    favorites: [
        {
            id: { type: String, required: true },
            name: String,
            artist_name: String,
            image: String,
            duration: String,
            audio: String
        }
    ]
});

// Pre-save password function
userSchema.pre('save', async function () {
    if (!this.isModified('password')) return;
    const salt = await bycrypt.genSalt(10);
    this.password = await bycrypt.hash(this.password, salt);
});

// Compare password
userSchema.methods.comparePassword = function (enteredPassword) {
    return bycrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model("User", userSchema);

export default User;