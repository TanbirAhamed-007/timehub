import { AdminorderMail } from "../mailsend/AdminOrderMailSend.js"
import { UserorderMail } from "../mailsend/UserOrderMailSend.js"
import OrderSchema, { orderSchema } from "../Models/OrderSchema.js"
import ProductSchema from "../Models/ProductSchema.js"
import UserSchema from "../Models/UserSchema.js"

export const createOrder = async (req, res) => {
    try {
        const { name, mobilenumber, email, city, pin, landmark, quantity, paymentmethod } = req.body
        const { productid } = req.params

        const product = await ProductSchema.findById(productid)
        const productname = product.title
        const images = product.image
        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product Not Found"
            })
        }
        const price = product.price
        const totalprice = price * quantity
        const data = await OrderSchema.create({ name, mobilenumber, email, city, pin, landmark, quantity, price, totalprice, productid, userid: req.userid, adminid: product.adminid, productitle: product.title, image: images, paymentmethod })

        UserorderMail(productname, email)

        const adminId = product.adminid
        const admin = await UserSchema.findById(adminId)

        const adminemail = admin.email
        const buyername = data.name
        const number = data.mobilenumber

        AdminorderMail(adminemail, productid, buyername, number)
        return res.status(201).json({
            success: true,
            message: "Your Order Has Been Placed",
            data: data
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const CancelOrder = async (req, res) => {
    try {
        const { orderid } = req.params
        const userid = req.userid

        const order = await OrderSchema.findOneAndDelete({ _id: orderid, userid: userid })

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order Not found"
            })
        }
        return res.status(200).json({
            success: true,
            message: "Your Order Is Successfully Canceld",
            data: order
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const getUserOrder = async (req, res) => {
    try {
        const userid = req.userid

        const order = await OrderSchema.find({ userid: userid })

        // if (order.length === 0) {
        //     return res.status(404).json({
        //         success: false,
        //         message: "You Have No Order"
        //     })
        // }
        return res.status(200).json({
            success: true,
            message: "Your Order Fetched Successfully",
            data: order
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const getAdminAllorder = async (req, res) => {
    try {
        const adminid = req.userid
        const order = await OrderSchema.find({ adminid: adminid })

        if (order.length === 0 || !order) {
            return res.status(404).json({
                success: false,
                message: "You Have No Order"
            })
        }
        return res.status(200).json({
            success: true,
            message: "Your Order Fetched Successfully",
            data: order
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}
export const countOrder = async (req, res) => {
    try {
        const adminid = req.userid
        const totalOrder = await OrderSchema.countDocuments({
            adminid: adminid
        })
        return res.status(200).json({
            success: true,
            message: "Total Order Count Feacth SuccessFully",
            data: totalOrder
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const UpdateOrderStatus = async (req, res) => {
    try {
        const { orderid } = req.params
        const { status } = req.body

        const order = await OrderSchema.findById(orderid)

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order Not Found"
            })
        }

        order.status = status
        await order.save()

        return res.status(200).json({
            success: true,
            message: "Order Status Updated Successfully",
            data: order
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}