import mongoose from "mongoose";
import dotenv from 'dotenv/config'

const url = process.env.URL

export const DbConnect = async () => {
    try {
        await mongoose.connect(url)
        console.log("Db Connected");

    } catch (error) {
        console.log("Db Not Connected", error);
    }
}