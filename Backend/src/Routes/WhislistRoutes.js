import express from 'express'
import { getallwhislist, removewhislist, whislist } from '../Controllers/WhislistController.js'
import { hasToken } from '../MiddleWare/hasToken.js'


const whislistRouter = express.Router()

whislistRouter.post('/whislist/:itemid', hasToken, whislist)
whislistRouter.get('/allwhislistitem', hasToken, getallwhislist)
whislistRouter.delete('/removewhislist/:id', hasToken, removewhislist)

export default whislistRouter