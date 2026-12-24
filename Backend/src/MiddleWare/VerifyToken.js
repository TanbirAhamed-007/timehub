import bcrypt from "bcrypt";
import UserSchema from "../Models/UserSchema.js";

export const verifyToken = async (req, res) => {
    try {
        const { userid } = req.params;
        const { otp } = req.body;

        if (!otp) {
            return res.status(400).json({
                success: false,
                message: "Please enter your OTP!",
            });
        }

        const user = await UserSchema.findById(userid);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found!",
            });
        }

        if (user.issverified) {
            return res.status(400).json({
                success: false,
                message: "User already verified!",
            });
        }

        if (!user.otp || !user.otpExpire || user.otpExpire <= Date.now()) {
            return res.status(400).json({
                success: false,
                message: "OTP expired or not found!",
            });
        }

        const isMatch = await bcrypt.compare(otp.toString(), user.otp);

        if (!isMatch) {
            return res.status(400).json({
                success: false,
                message: "Invalid OTP!",
            });
        }

        user.otp = null;
        user.otpExpire = null;
        user.issverified = true;

        await user.save();

        return res.status(200).json({
            success: true,
            message: "User verified successfully!",
        });

    } catch (e) {
        return res.status(500).json({
            success: false,
            message: e.message,
        });
    }
};