import express from 'express'
import dotenv from 'dotenv/config'
import { DbConnect } from './src/config/Mongodb.js'
import UserRouter from './src/Routes/UserRoute.js'
import ProductRoute from './src/Routes/ProductRoutes.js'
import OrderRoute from './src/Routes/OrderRoutes.js'
import cors from 'cors'
import whislistRouter from './src/Routes/WhislistRoutes.js'
import cartRouter from './src/Routes/CartRoutes.js'
import SearchRouter from './src/Routes/SearchRoute.js'

const app = express()
const port = process.env.PORT || 4000

await DbConnect()
app.use(express.json())
app.use(cors())
app.use("/User", UserRouter)
app.use("/Product", ProductRoute)
app.use("/Product", OrderRoute)
app.use('/Product', whislistRouter)
app.use('/Product', cartRouter)
app.use('/Product',SearchRouter)
app.get('/test', (req, res) => {
    res.send('Backend Server Running Successfully');
});

app.listen(port, () => {
    console.log(`Server Is Running At Port ${port}`);
})