import express from 'express'
import { CancelOrder, countOrder, createOrder, getAdminAllorder, getUserOrder, UpdateOrderStatus } from '../Controllers/OrderController.js'
import { hasToken } from '../MiddleWare/hasToken.js'
import { Admin } from '../MiddleWare/Admin.js'
import { OrderValidationsSchema, ValidateOrder } from '../Validations/OrderValidations.js'

const OrderRoute = express.Router()

OrderRoute.post("/order/:productid", hasToken, ValidateOrder(OrderValidationsSchema), createOrder)
OrderRoute.delete("/cancelorder/:orderid", hasToken, CancelOrder)
OrderRoute.get("/getalluserorder", hasToken, getUserOrder)
OrderRoute.get("/getalladminorder", hasToken, Admin, getAdminAllorder)
OrderRoute.get("/adminordercount", hasToken, Admin, countOrder)
OrderRoute.put("/updatestatus/:orderid", hasToken, Admin, UpdateOrderStatus)

export default OrderRoute