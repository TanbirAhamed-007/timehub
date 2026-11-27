import React, { useContext, useState } from 'react'
import { UserContext } from '../Context/UserContext'
import { AdminUserProductsContext } from '../Context/AdminUserProductContext'
import { useNavigate } from 'react-router-dom'
import Loading from './Loading'
import toast from 'react-hot-toast'

const AdminProductAddPage = () => {

    const { productAdd, loading } = useContext(AdminUserProductsContext)
    const navigate = useNavigate()

    const [menuOpen, setMenuOpen] = useState(false)

    const [productName, setProductName] = useState('')
    const [productDescription, setProductDescription] = useState('')
    const [productBrand, setProductBrand] = useState('')
    const [productPrice, setProductPrice] = useState('')
    const [productimage, setProductImage] = useState(null)

    if (loading) {
        return <Loading />
    }

    const addProduct = () => {

        if (!productName.trim() || !productDescription.trim() || !productBrand.trim() || !productPrice || !productimage) {
            return toast.error("Please fill all fields and select an image")
        }

        if (Number(productPrice) <= 0) {
            return toast.error("Price must be greater than 0")
        }

        const data = new FormData();
        data.append("title", productName)
        data.append("description", productDescription)
        data.append("brand", productBrand)
        data.append("price", productPrice)

        data.append("image", productimage)

        productAdd(data)
    }

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white">
            <nav className="bg-black border-b border-yellow-500/20 shadow-xl sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4">

                    <div className="flex justify-between items-center h-16">
                        <div className="text-yellow-400 text-2xl font-bold tracking-widest">
                            TIME VERSE
                        </div>
                        <div className="hidden md:flex space-x-8 text-gray-300">
                            <a href="/adminproductpage" className="hover:text-yellow-400">Products</a>
                            <a href="/adminorderpage" className="hover:text-yellow-400">Orders</a>
                            <a href="/admindashboard" className="hover:text-yellow-400">Dash Board</a>
                        </div>
                        <div className="md:hidden text-yellow-400 text-3xl">
                            <button onClick={() => setMenuOpen(!menuOpen)}>
                                ☰
                            </button>
                        </div>

                    </div>
                </div>
                {menuOpen && (
                    <div className="md:hidden bg-black border-t border-yellow-500/20 text-center py-4 space-y-3">

                        <a href="/adminproductpage" className="block text-gray-300 hover:text-yellow-400">
                            Products
                        </a>
                        <hr className="border-yellow-500/20" />

                        <a href="/adminorderpage" className="block text-gray-300 hover:text-yellow-400">
                            Orders
                        </a>
                        <hr className="border-yellow-500/20" />

                        <a href="/admindashboard" className="block text-gray-300 hover:text-yellow-400">
                            Dash Board
                        </a>
                        <hr className="border-yellow-500/20" />
                    </div>
                )}
            </nav>
            <div className="max-w-4xl mx-auto mt-6 px-4">
                <button
                    onClick={() => navigate('/admindashboard')}
                    className="bg-yellow-500 text-black px-4 py-2 rounded-full font-semibold hover:bg-yellow-400"
                >
                    ← Back
                </button>
            </div>
            <div className="flex justify-center mt-6 px-4">

                <div className="w-full max-w-md bg-black border border-yellow-500/20 rounded-2xl shadow-xl p-6">

                    <h2 className="text-2xl text-center font-bold text-yellow-400 mb-6">
                        CREATE PRODUCT
                    </h2>

                    <input
                        value={productName}
                        onChange={(e) => setProductName(e.target.value)}
                        className="w-full mb-3 p-3 rounded bg-[#111] border border-yellow-500/20 text-white"
                        placeholder="Product Name"
                    />

                    <input
                        value={productDescription}
                        onChange={(e) => setProductDescription(e.target.value)}
                        className="w-full mb-3 p-3 rounded bg-[#111] border border-yellow-500/20 text-white"
                        placeholder="Description"
                    />

                    <input
                        value={productBrand}
                        onChange={(e) => setProductBrand(e.target.value)}
                        className="w-full mb-3 p-3 rounded bg-[#111] border border-yellow-500/20 text-white"
                        placeholder="Brand"
                    />

                    <input
                        type="number"
                        value={productPrice}
                        onChange={(e) => setProductPrice(e.target.value)}
                        className="w-full mb-3 p-3 rounded bg-[#111] border border-yellow-500/20 text-white"
                        placeholder="Price"
                    />

                    <input
                        type="file"
                        onChange={(e) => setProductImage(e.target.files[0])}
                        className="w-full mb-4 text-gray-300"
                    />

                    <button
                        onClick={addProduct}
                        className="w-full bg-yellow-500 text-black py-3 rounded-full font-semibold hover:bg-yellow-400"
                    >
                        Add Product
                    </button>

                </div>
            </div>

        </div>
    )
}

export default AdminProductAddPage