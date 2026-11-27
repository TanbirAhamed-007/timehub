import mongoose from "mongoose";

export const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        requred: true
    },
    email: {
        type: String,
        requred: true,
        unique: true
    },
    password: {
        type: String,
        requred: true
    },
    role: {
        enum: ["user", "admin"],
        default: "user",
        type: String,
        requred: true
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