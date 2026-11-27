import React, { useContext, useState } from 'react'
import { UserContext } from '../Context/UserContext'
import AdminOrderLists from '../Components/AdminOrderLists'
import { useNavigate } from 'react-router-dom'

const AdminAllOrderPage = () => {
    const navigate = useNavigate()
    const [menuOpen, setMenuOpen] = useState(false)

    return (

        <div className="min-h-screen bg-[#0a0a0a]">
            <nav className="bg-black border-b border-yellow-500/20 shadow-xl sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4">

                    <div className="flex justify-between h-16 items-center">
                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => navigate(-1)}
                                className="bg-yellow-500 text-black px-3 py-1 rounded-full font-bold hover:bg-yellow-400"
                            >
                                ← Back
                            </button>

                            <div className="text-yellow-400 text-2xl font-bold tracking-widest">
                                TIME VERSE
                            </div>
                        </div>
                        <div className="hidden md:flex space-x-8 text-gray-300 font-medium">
                            <a href="/adminproductadd" className="hover:text-yellow-400">
                                Add Product
                            </a>
                            <a href="/adminproductpage" className="hover:text-yellow-400">
                                All Products
                            </a>
                            <a href="/admindashboard" className="block text-gray-300 hover:text-yellow-400">
                                Dash Board
                            </a>
                        </div>
                        <button
                            onClick={() => setMenuOpen(!menuOpen)}
                            className="md:hidden text-yellow-400 text-3xl"
                        >
                            ☰
                        </button>

                    </div>
                </div>
                {menuOpen && (
                    <div className="md:hidden bg-black border-t border-yellow-500/20 text-center py-4 space-y-3">

                        <a href="/adminproductadd" className="block text-gray-300 hover:text-yellow-400">
                            Add Product
                        </a>
                        <hr className="border-yellow-500/20" />

                        <a href="/adminproductpage" className="block text-gray-300 hover:text-yellow-400">
                            All Products
                        </a>
                        <hr className="border-yellow-500/20" />
                        <a href="/admindashboard" className="block text-gray-300 hover:text-yellow-400">
                            Dash Board
                        </a>
                        <hr className="border-yellow-500/20" />
                    </div>
                )}
            </nav>
            <div className="px-4 py-6">
                <AdminOrderLists />
            </div>

        </div>
    )
}

export default AdminAllOrderPage