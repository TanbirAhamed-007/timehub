import ProductSchema from "../Models/ProductSchema.js";

export const SearchProduct = async (req, res) => {
    try {
        const keyword = req.query.keyword.trim()

        if (!keyword) {
            return res.status(200).json({
                success: true,
                data: [],
            });
        }
        const data = await ProductSchema.find({
            title: {
                $regex: keyword,
                $options: "i"
            }
        })
        return res.status(200).json({
            success: true,
            data: data,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}