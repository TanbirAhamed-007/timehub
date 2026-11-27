import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Loading from "./Loading";
import toast from "react-hot-toast";
import axios from "axios";
import { AdminUserProductsContext } from "../Context/AdminUserProductContext";
import { API_URL } from "../config/Api";

const ProductViewPage = () => {
    const { CartProduct } = useContext(AdminUserProductsContext)
    const navigate = useNavigate();
    const { id } = useParams()

    const [product, setProduct] = useState([])
    const [loading, setloading] = useState(false)

    const viewProduct = async () => {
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


    const buyproduct = async () => {
        navigate(`/buynow/${id}`)
    }
    useEffect(() => {
        viewProduct()
    }, [])
    if (loading) {
        return <Loading />
    }
    return (
        <div className="min-h-screen bg-[#0a0a0a] px-4 py-8">
            <h1 className="text-center text-3xl font-bold text-yellow-400 tracking-widest mb-6">
                VIEW PRODUCT
            </h1>
            <div className="max-w-5xl mx-auto bg-[#111111] border border-yellow-500/20 rounded-2xl shadow-2xl overflow-hidden">
                <div className="p-4 border-b border-yellow-500/10 flex items-center">
                    <button
                        onClick={() => navigate("/main")}
                        className="bg-yellow-500 text-black px-4 py-2 rounded-full font-semibold hover:bg-yellow-400 transition"
                    >
                        ← Back
                    </button>
                </div>
                <div className="grid md:grid-cols-2">
                    <div className="bg-black flex items-center justify-center p-6">

                        <img
                            src={product.image}
                            alt="product"
                            className="w-full h-[420px] object-cover rounded-xl border border-yellow-500/20"
                        />

                    </div>
                    <div className="flex flex-col justify-center gap-4 p-6 text-white">

                        <h2 className="text-3xl font-bold text-yellow-400">
                            {product.title}
                        </h2>

                        <p className="text-gray-300 leading-relaxed">
                            {product.description}
                        </p>

                        <div className="text-2xl font-bold text-white">
                            ₹ {product.price}
                        </div>

                        <div className="text-sm text-gray-400">
                            Brand:{" "}
                            <span className="text-yellow-400 font-medium">
                                {product.brand}
                            </span>
                        </div>
                        <div className="flex gap-4 mt-6">
                            <button
                                onClick={buyproduct}
                                className="flex-1 border border-yellow-500 text-yellow-400 py-3 rounded-xl font-semibold hover:bg-yellow-500 hover:text-black transition"
                            >
                                Buy Now
                            </button>

                        </div>

                    </div>

                </div>

            </div>
        </div>
    )
}

export default ProductViewPage