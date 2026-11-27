import cartSchema from "../Models/CartSchema.js";
import ProductSchema from "../Models/ProductSchema.js";


export const addToCart = async (req, res) => {
    try {
        const { itemid } = req.params
        const products = await ProductSchema.findById(itemid)
        const AlreadyAdded = await cartSchema.findOne({ itemid, userid: req.userid })
        if (AlreadyAdded) {
            return res.status(400).json({
                success: false,
                message: "Item Already Added In Your Cart"
            })
        }

        const data = await cartSchema.create({
            itemid,
            userid: req.userid,
            title: products.title,
            price: products.price,
            description: products.description,
            brand: products.brand,
            image: products.image,
        })



        return res.status(201).json({
            success: true,
            message: "Item Added Successfully in Your Cart",
            data: data,
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}



export const getAllCartItem = async (req, res) => {
    try {
        const data = await cartSchema.find({ userid: req.userid })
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

export const removeFromCart = async (req, res) => {
    try {
        const { id } = req.params

        const data = await cartSchema.findOneAndDelete({
            _id: id,
            userid: req.userid
        })

        if (!data) {
            return res.status(404).json({
                success: false,
                message: "Cart item not found"
            })
        }

        return res.status(200).json({
            success: true,
            message: "Item removed from cart",
            data
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const cartproductcount = async (req, res) => {
    try {
        const userid = req.userid
        const totalproduct = await cartSchema.countDocuments({
            userid: userid
        })
        return res.status(200).json({
            success: true,
            data: totalproduct
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}