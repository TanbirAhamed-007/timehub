import express from "express"
import { hasToken } from "../MiddleWare/hasToken.js"
import { SearchProduct } from "../Controllers/SearchController.js"

const SearchRouter = express.Router()

SearchRouter.get("/SearchProduct", hasToken, SearchProduct)

export default SearchRouter