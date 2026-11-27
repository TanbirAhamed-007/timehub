import mongoose from "mongoose";

export const WatchSessionSchema = new mongoose.Schema({
    userid: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
    issuedAt: {
        type: Date,
        default: Date.now
    }
}, { timeStamps: true })

export default mongoose.model('WSessions', WatchSessionSchema)