import express from 'express'
import { CreateUser, ResendOtp, totaluserCount, Userlogin, Userlogout } from '../Controllers/UserControllers.js'
import { hasToken } from '../MiddleWare/hasToken.js'
import { uservaildateSchema, validateuser } from '../Validations/UserValidation.js'
import { uservaildateLoginSchema, validateLoginuser } from '../Validations/LoginValidation.js'
import { verifyToken } from '../MiddleWare/VerifyToken.js'
const UserRouter = express.Router()

UserRouter.post('/Create', validateuser(uservaildateSchema), CreateUser)
UserRouter.post('/login', validateLoginuser(uservaildateLoginSchema), Userlogin)
UserRouter.delete('/logout', hasToken, Userlogout)
UserRouter.post("/verify/:userid", verifyToken)
UserRouter.get("/totalusercount", hasToken, totaluserCount)
UserRouter.post("/resendotp/:id", ResendOtp)


export default UserRouter