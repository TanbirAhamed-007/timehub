import React, { useContext, useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import toast from 'react-hot-toast'
import Loading from './Loading'
import { AdminUserProductsContext } from '../Context/AdminUserProductContext'
import { API_URL } from '../config/Api'

const BuyNow = () => {
    const { id } = useParams()
    const navigate = useNavigate()

    const [loading, setloading] = useState(false)
    const [product, setProduct] = useState([])
    const [quantity, setquantity] = useState(1)
    const { orderProduct } = useContext(AdminUserProductsContext)

    const [name, setname] = useState("")
    const [mobileNumber, setMobileNumber] = useState("")
    const [email, setEmail] = useState("")
    const [city, setcity] = useState("")
    const [pin, setpin] = useState("")
    const [landmark, setLandmark] = useState("")

    const [errors, setErrors] = useState({})

    const buynowgetproduct = async () => {
        setloading(true)
        try {
            const accessToken = localStorage.getItem('accessToken')
            const response = await axios.get(
                `${API_URL}/Product/SingleProduct/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${accessToken}`
                    }
                }
            )
            setProduct(response.data.data)
        } catch (error) {
            toast.error("Something Went Wrong")
        } finally {
            setloading(false)
        }
    }

    useEffect(() => {
        buynowgetproduct()
    }, [])

    const confromorder = () => {
        const newErrors = {}

        if (!name.trim()) {
            newErrors.name = "Full Name is required!"
        }

        if (!mobileNumber.trim()) {
            newErrors.mobileNumber = "Mobile Number is required!"
        }

        if (!email.trim()) {
            newErrors.email = "Email is required!"
        }

        if (!city.trim()) {
            newErrors.city = "City is required!"
        }

        if (!pin.trim()) {
            newErrors.pin = "PIN Code is required!"
        }

        if (!landmark.trim()) {
            newErrors.landmark = "Landmark is required!"
        }

        if (!quantity || Number(quantity) < 1) {
            newErrors.quantity = "Enter a valid quantity!"
        }

        setErrors(newErrors)

        if (Object.keys(newErrors).length > 0) {
            return
        }

        const data = {
            name,
            mobilenumber: mobileNumber,
            email,
            city,
            pin,
            landmark,
            quantity
        }

        orderProduct(product._id, data)

        setname('')
        setEmail('')
        setLandmark('')
        setMobileNumber('')
        setcity('')
        setpin('')
        setErrors({})
    }

    if (loading) {
        return <Loading />
    }

    return (
        <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-4 py-8">
            <div className="w-full max-w-3xl bg-[#111111] border border-yellow-500/20 rounded-2xl shadow-2xl overflow-hidden">
                <div className="flex items-center justify-between p-4 border-b border-yellow-500/10">
                    <button
                        onClick={() => navigate(`/main`)}
                        className="bg-yellow-500 text-black px-4 py-2 rounded-full font-semibold hover:bg-yellow-400 transition"
                    >
                        ← Back
                    </button>
                    <h1 className="text-2xl font-bold text-yellow-400 tracking-widest">
                        CHECKOUT
                    </h1>

                    <div className="w-16"></div>
                </div>

                <div className="p-6 space-y-5 text-white">
                    <div className="flex items-center gap-4 bg-black/40 border border-yellow-500/20 p-3 rounded-xl">
                        <img
                            src={product.image}
                            className="w-16 h-16 object-cover rounded-lg border border-yellow-500/20"
                        />

                        <div>
                            <h2 className="text-yellow-400 font-bold">
                                {product.title}
                            </h2>
                            <p className="text-gray-300 font-semibold">
                                ₹ {product.price}
                            </p>
                        </div>
                    </div>

                    <h3 className="text-center text-lg font-bold">
                        Delivery Details
                    </h3>

                    <div>
                        {errors.name && (
                            <p className="text-red-500 text-xs mb-1">{errors.name}</p>
                        )}
                        <input value={name} onChange={(e) => setname(e.target.value)} placeholder="Full Name" className="w-full bg-black border border-yellow-500/20 p-2 rounded text-sm text-white" />
                    </div>

                    <div>
                        {errors.mobileNumber && (
                            <p className="text-red-500 text-xs mb-1">{errors.mobileNumber}</p>
                        )}
                        <input value={mobileNumber} onChange={(e) => setMobileNumber(e.target.value)} placeholder="Mobile Number" className="w-full bg-black border border-yellow-500/20 p-2 rounded text-sm text-white" />
                    </div>

                    <div>
                        {errors.email && (
                            <p className="text-red-500 text-xs mb-1">{errors.email}</p>
                        )}
                        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full bg-black border border-yellow-500/20 p-2 rounded text-sm text-white" />
                    </div>

                    <div>
                        {errors.city && (
                            <p className="text-red-500 text-xs mb-1">{errors.city}</p>
                        )}
                        <input value={city} onChange={(e) => setcity(e.target.value)} placeholder="City" className="w-full bg-black border border-yellow-500/20 p-2 rounded text-sm text-white" />
                    </div>

                    <div>
                        {errors.pin && (
                            <p className="text-red-500 text-xs mb-1">{errors.pin}</p>
                        )}
                        <input value={pin} onChange={(e) => setpin(e.target.value)} placeholder="PIN Code" className="w-full bg-black border border-yellow-500/20 p-2 rounded text-sm text-white" />
                    </div>

                    <div>
                        {errors.landmark && (
                            <p className="text-red-500 text-xs mb-1">{errors.landmark}</p>
                        )}
                        <input value={landmark} onChange={(e) => setLandmark(e.target.value)} placeholder="Landmark" className="w-full bg-black border border-yellow-500/20 p-2 rounded text-sm text-white" />
                    </div>

                    <div>
                        {errors.quantity && (
                            <p className="text-red-500 text-xs mb-1">{errors.quantity}</p>
                        )}
                        <input
                            type="number"
                            value={quantity}
                            onChange={(e) => setquantity(e.target.value)}
                            placeholder="Quantity"
                            className="w-full bg-black border border-yellow-500/20 p-2 rounded text-sm text-white"
                        />
                    </div>

                    <div className="bg-black/40 border border-yellow-500/20 p-3 rounded-lg">
                        <h4 className="font-semibold text-yellow-400 mb-2">
                            Order Summary
                        </h4>

                        <div className="flex justify-between text-sm text-gray-300">
                            <span>Price:</span>
                            <span>₹{product.price}</span>
                        </div>

                        <div className="flex justify-between text-sm text-gray-300">
                            <span>Quantity:</span>
                            <span>{quantity}</span>
                        </div>

                        <div className="flex justify-between font-bold text-yellow-400 mt-2">
                            <span>Total:</span>
                            <span>₹ {quantity * product.price}</span>
                        </div>
                    </div>

                    <div className="bg-black/40 border border-yellow-500/20 p-3 rounded-lg">
                        <h4 className="font-semibold text-yellow-400 mb-2">
                            Payment Method
                        </h4>

                        <label className="flex items-center gap-2 text-sm text-gray-300">
                            <input type="radio" checked readOnly className="accent-yellow-500" />
                            Cash on Delivery (COD)
                        </label>
                    </div>

                    <button
                        onClick={confromorder}
                        className="w-full bg-yellow-500 text-black py-3 rounded-xl font-semibold hover:bg-yellow-400 transition"
                    >
                        Confirm Order
                    </button>
                </div>
            </div>
        </div>
    )
}

export default BuyNow