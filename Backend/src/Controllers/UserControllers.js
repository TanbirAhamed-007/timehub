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

        const data = await UserSchema.create({ name, email, password: hashpass, role })

        console.log("4. USER CREATED");
        console.log(`${email}`)

        const token = jwt.sign({ id: data._id }, process.env.secretkey, {
            expiresIn: '10min'
        })
        data.token = token
        data.save()

        console.log("5. TOKEN SAVED");


        await mailsend(token, email)

        console.log("6. MAIL FUNCTION FINISHED");

        return res.status(201).json({
            success: true,
            message: "User Created SuccessFully",
            data: data
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "User Not Created", error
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