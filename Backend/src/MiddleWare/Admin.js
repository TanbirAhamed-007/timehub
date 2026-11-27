import UserSchema from "../Models/UserSchema.js";

export const Admin = async (req, res, next) => {
    try {
        const user = await UserSchema.findById(req.userid)
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Admin Not Found",
            })
        }
        if (user.role !== "admin") {
            return res.status(403).json({
                success: false,
                message: "Admin Only",
            })
        }
        next()
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}