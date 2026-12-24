import ProductSchema from "../Models/ProductSchema.js";

export const CreateProduct = async (req, res) => {
    try {
        const imageurl = req.file.path;
        console.log("FILE:", req.file);
        const { title, description, price, brand, image } = req.body

        const ExistingProduct = await ProductSchema.findOne({
            title: title.trim(),
            adminid: req.userid
        }).collation({ locale: 'en', strength: 2 })


        if (ExistingProduct) {
            return res.status(409).json({
                success: false,
                message: "Product Title Is Already Exist"
            })
        }


        const data = await ProductSchema.create({ title: title.trim(), description, price, brand, image: imageurl, adminid: req.userid })

        return res.status(201).json({
            success: true,
            message: "Product Created Successfully",
            data: data
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const GetAllProduct = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1
        const limit = parseInt(req.query.limit) || 20

        const skip = (page - 1) * limit


        const data = await ProductSchema.find({}).skip(skip).limit(limit)

        return res.status(200).json({
            success: true,
            message: "All Product Fetched Successfully",
            data: data
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const GetAdminProduct = async (req, res) => {
    try {
        const data = await ProductSchema.find({ adminid: req.userid })

        return res.status(200).json({
            success: true,
            message: "All Product Fetched Successfully",
            data: data
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const GetSingleProduct = async (req, res) => {
    try {
        const { id } = req.params
        const product = await ProductSchema.findById(id)

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product Not Found"
            })
        }

        return res.status(200).json({
            success: true,
            message: "Product Found",
            data: product
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const UpdateProduct = async (req, res) => {
    try {
        const { title, description, price, brand } = req.body
        const { id } = req.params

        const data = await ProductSchema.findOne({
            _id: id,
            adminid: req.userid
        })

        if (!data) {
            return res.status(404).json({
                success: false,
                message: "Product Not Found"
            })
        }

        const ExistingProduct = await ProductSchema.findOne({
            title: title.trim(),
            adminid: req.userid,
            _id: { $ne: id }
        }).collation({ locale: "en", strength: 2 })

        if (ExistingProduct) {
            return res.status(409).json({
                success: false,
                message: "Product Title Is Already Exist"
            })
        }

        data.title = title.trim()
        data.description = description
        data.price = price
        data.brand = brand

        if (req.file) {
            data.image = req.file.path
        }

        await data.save()

        return res.status(200).json({
            success: true,
            message: "Product Updated Successfully",
            data: data
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const DeleteProduct = async (req, res) => {
    const { id } = req.params
    const data = await ProductSchema.findOneAndDelete({ _id: id, adminid: req.userid })
    if (!data) {
        return res.status(404).json({
            success: false,
            message: "Product Not Found"
        })
    }
    return res.status(200).json({
        success: true,
        message: "Product Deleted Successfully",
        data: data
    })
}

export const totalproductcount = async (req, res) => {
    try {
        const adminid = req.userid
        const totalproduct = await ProductSchema.countDocuments({
            adminid: adminid
        })
        return res.status(200).json({
            success: true,
            message: "Total Product Count Feacth SuccessFully",
            data: totalproduct
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}