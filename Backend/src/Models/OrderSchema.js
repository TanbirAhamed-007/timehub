import mongoose from "mongoose";

export const orderSchema = new mongoose.Schema({
    productid: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true
    },
    productitle: {
        type: String,
        ref: "Product",
        required: true
    },
    adminid: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "UserWatch",
        required: true
    },
    userid: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "UserWatch",
        required: true
    },
    name: {
        type: String,
        required: true
    },
    mobilenumber: {
        type: Number,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    city: {
        type: String,
        required: true
    },
    pin: {
        type: Number,
        required: true
    },
    landmark: {
        type: String,
        required: true
    },
    quantity: {
        type: Number,
        required: true
    },
    paymentmethod: {
        enum: ["Cash On Delivery"],
        default: "Cash On Delivery",
        type: String,
        requred: true
    },
    price: {
        type: Number,
        required: true
    },
    totalprice: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        enum: ["Processing", "Shipped", "Out for Delivery", "Delivered"],
        default: "Processing"
    },
    image: {
        type: String,
        requred: true
    }
})

export default mongoose.model("watchorder", orderSchema)