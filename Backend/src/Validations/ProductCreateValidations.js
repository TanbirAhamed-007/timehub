import yup, { Schema } from 'yup'

export const ProductCreateSchema = yup.object({
    title: yup.string().required('Enter Product Name').trim().min(3),
    description: yup.string().required('Enter Product Description').min(5),
    brand: yup.string().required('Enter Product brand').min(3),
    price: yup.number().required('Enter Product Price').typeError('Enter Product Price')
})

export const ValidateProduct = (Schema) => async (req, res, next) => {
    try {
        await Schema.validate(req.body);
        next()
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
}