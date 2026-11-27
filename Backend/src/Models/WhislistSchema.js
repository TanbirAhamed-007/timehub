import mongoose from "mongoose";
export const WhislistSchema = new mongoose.Schema({
    userid: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "UserWatch",
        required: true
    },
    itemid: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true
    },
    title: {
        type: String,
        required: true
    },
    price: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    brand: {
        type: String,
        required: true
    }, 
    image:{
    type: String,
    required: true
}
})

export default mongoose.model('whislist', WhislistSchema)