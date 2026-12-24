import UserSchema from "../Models/UserSchema.js";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import WatchSessionSchema from "../Models/SessionSchema.js";
import { mailsend } from "../mailsend/VerifyMailSend.js";

export const CreateUser = async (req, res) => {
    try {
        console.log("CREATE USER API HIT");

        const { name, email, password, role } = req.body
        const sameEmail = await UserSchema.findOne({ email })
        if (sameEmail) {
            return res.status(401).json({
                success: false,
                message: `Email already exist ${email}`
            })
        }

        console.log("2. EMAIL CHECK DONE");

        const hashpass = await bcrypt.hash(password, 10)

        console.log("3. PASSWORD HASH DONE");

        // 6 digit OTP generate
        const otp = Math.floor(100000 + Math.random() * 900000).toString()

        // OTP hash
        const hashedOtp = await bcrypt.hash(otp, 10)

        // 5 minute expiry
        const otpExpire = new Date(Date.now() + 5 * 60 * 1000)

        const data = await UserSchema.create({
            name,
            email,
            password: hashpass,
            role: "user",
            otp: hashedOtp,
            otpExpire
        })

        await mailsend(otp, email)

        return res.status(201).json({
            success: true,
            message: "User Created Successfully",
            userid: data._id
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "User Not Created",
            error: error.message
        })
    }
}

export const ResendOtp = async (req, res) => {
    try {
        const { id } = req.params

        const user = await UserSchema.findById(id)

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found!"
            })
        }

        if (user.issverified) {
            return res.status(400).json({
                success: false,
                message: "User already verified!"
            })
        }
        if (user.otpExpire &&
            user.otpExpire.getTime() - Date.now() > 4 * 60 * 1000) {
            return res.status(429).json({
                success: false,
                message: "Please wait before resending OTP!"
            })
        }

        const otp = Math.floor(100000 + Math.random() * 900000).toString()
        const hashedOtp = await bcrypt.hash(otp, 10)

        user.otp = hashedOtp
        user.otpExpire = new Date(Date.now() + 5 * 60 * 1000)
        const email = user.email
        await user.save()
        await mailsend(otp, email)

        return res.status(200).json({
            success: true,
            message: "OTP sent successfully!"
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const Userlogin = async (req, res) => {
    try {
        const { email, password } = req.body
        const user = await UserSchema.findOne({ email: email });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User Not Found"
            })
        }
        const passwordcheck = await bcrypt.compare(password, user.password);
        if (!passwordcheck) {
            return res.status(400).json({
                success: false,
                message: "Incorrect Password"
            });
        }
        if (passwordcheck && user.issverified === true) {
            await WatchSessionSchema.findOneAndDelete({ userid: user._id })
            await WatchSessionSchema.create({ userid: user._id })
            const accessToken = jwt.sign({ id: user._id }, process.env.secretkey, {
                expiresIn: "10days"
            })

            user.isslogin = true;
            await user.save()

            return res.status(200).json({
                success: true,
                message: "Login Successfull",
                data: user,
                accessToken: accessToken
            });
        } else {
            return res.status(400).json({
                success: false,
                message: "Complete Verification First Then Login"
            });
        }
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const Userlogout = async (req, res) => {
    try {
        const exist = await WatchSessionSchema.findOne({ userid: req.userid })
        const user = await UserSchema.findById(req.userid)

        if (exist) {
            await WatchSessionSchema.findOneAndDelete({ userid: req.userid })
            user.isslogin = false
            await user.save()
            return res.status(200).json({
                success: true,
                message: "User Successfully Logout"
            })
        } else {
            return res.status(401).json({
                success: false,
                message: "User Had No Active Session"
            })
        }
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}
export const totaluserCount = async (req, res) => {
    try {
        const totalusercount = await UserSchema.countDocuments({
            role: "user"
        });

        return res.status(200).json({
            success: true,
            message: "Total User Count Fetched Successfully",
            data: totalusercount
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};