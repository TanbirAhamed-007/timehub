import yup, { Schema } from 'yup'

export const uservaildateLoginSchema = yup.object({
    email: yup.string().required('Enter Your Email').email().required('Enter Your Email'),
    password: yup.string()
        .required('Please Enter your password')
})

export const validateLoginuser = (Schema) => async (req, res, next) => {
    try {
        await Schema.validate(req.body);
        next()
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
}