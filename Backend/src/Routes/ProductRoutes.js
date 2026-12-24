import express from 'express'
import { hasToken } from '../MiddleWare/hasToken.js'
import { Admin } from '../MiddleWare/Admin.js'
import { CreateProduct, DeleteProduct, GetAdminProduct, GetAllProduct, GetSingleProduct, totalproductcount, UpdateProduct } from '../Controllers/ProductController.js'
import upload from '../MiddleWare/Multer.js'
import { ProductCreateSchema, ValidateProduct } from '../Validations/ProductCreateValidations.js'
const ProductRoute = express.Router()

ProductRoute.post("/Create", hasToken, Admin, upload.single("image"), ValidateProduct(ProductCreateSchema), CreateProduct)
ProductRoute.get("/AllProducts", hasToken, GetAllProduct)
ProductRoute.get("/AdminProducts", hasToken, Admin, GetAdminProduct)
ProductRoute.get("/SingleProduct/:id", hasToken, GetSingleProduct)
ProductRoute.get("/totalproduct", hasToken, totalproductcount)
ProductRoute.put("/updateProduct/:id", hasToken, Admin, upload.single("image"), UpdateProduct)
ProductRoute.delete("/DeleteProduct/:id", hasToken, Admin, DeleteProduct)

export default ProductRoute