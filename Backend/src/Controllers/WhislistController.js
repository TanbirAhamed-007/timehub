import ProductSchema from "../Models/ProductSchema.js";
import WhislistSchema from "../Models/WhislistSchema.js";

export const whislist = async (req, res) => {
    try {
        const { itemid } = req.params
        const products = await ProductSchema.findById(itemid)
        const AlreadyAdded = await WhislistSchema.findOne({ itemid, userid: req.userid })
        if (AlreadyAdded) {
            return res.status(400).json({
                success: false,
                message: "Item Already Added In Whislist"
            })
        }

        const data = await WhislistSchema.create({
            itemid,
            userid: req.userid,
            title: products.title,
            price: products.price,
            description: products.description,
            brand: products.brand,
            image: products.image
        })



        return res.status(201).json({
            success: true,
            message: "Item Added Successfully in Whislist",
            data: data,
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}



export const getallwhislist = async (req, res) => {
    try {
        const data = await WhislistSchema.find({ userid: req.userid })
        return res.status(200).json({
            success: true,
            message: "Data Featch SuccessFully",
            data: data
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const removewhislist = async (req, res) => {
    try {
        const { id } = req.params

        const data = await WhislistSchema.findOneAndDelete({
            _id: id,
            userid: req.userid
        })

        if (!data) {
            return res.status(404).json({
                success: false,
                message: "Wishlist item not found"
            })
        }

        return res.status(200).json({
            success: true,
            message: "Item removed from wishlist",
            data
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}