import yup, { Schema } from 'yup'

export const OrderValidationsSchema = yup.object({
    name: yup.string().required('Enter Product Name').trim().min(3, "Name should have 3 letters"),
    mobilenumber: yup.string().required('Enter Product MobileNumber').min(10, 'Number Shuold Have 10 Numbers').max(10, 'Only 10 Numbers'),
    email: yup.string().required('Enter Product email').email(),
    city: yup.string().required('Enter City'),
    landmark: yup.string().required('Enter LandMark'),
    pin: yup.string().required('Enter Pin Code').min(6, 'Pin Code Should Have 6 Numbers').max(6, 'only 6 numbers'),


})

export const ValidateOrder = (Schema) => async (req, res, next) => {
    try {
        await Schema.validate(req.body);
        next()
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
}