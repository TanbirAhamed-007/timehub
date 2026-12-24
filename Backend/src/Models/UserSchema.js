import mongoose from "mongoose";

export const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        enum: ["user", "admin"],
        default: "user",
        type: String,
        required: true
    },
    otp: {
        type: String,
    },
    otpExpire: {
        type: Date
    },
    isslogin: {
        type: Boolean,
        default: false
    },
    issverified: {
        type: Boolean,
        default: false
    }
})

export default mongoose.model('UserWatch', UserSchema)