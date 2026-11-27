import express from 'express'
import { hasToken } from '../MiddleWare/hasToken.js'
import { addToCart, cartproductcount, getAllCartItem, removeFromCart } from '../Controllers/CartController.js'


const cartRouter = express.Router()

cartRouter.post('/cart/:itemid', hasToken, addToCart)
cartRouter.get('/getallcartitem', hasToken, getAllCartItem)
cartRouter.delete('/removecartitem/:id', hasToken, removeFromCart)
cartRouter.get('/totalcartitem',hasToken,cartproductcount)

export default cartRouter