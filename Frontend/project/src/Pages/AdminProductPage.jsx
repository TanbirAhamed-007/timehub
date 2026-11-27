import React, { useContext, useState } from 'react'
import AdminProductsLists from '../Components/AdminProductsLists'
import { UserContext } from '../Context/UserContext'
import { useNavigate } from 'react-router-dom'

const AdminProductPage = () => {
    const [menuOpen, setMenuOpen] = useState(false)
    const navigate = useNavigate()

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
                            <a href="/adminorderpage" className="hover:text-yellow-400">
                                Orders
                            </a>
                            <a href="/admindashboard" className="hover:text-yellow-400">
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

                // MOBILE MENU //
                {menuOpen && (
                    <div className="md:hidden bg-black border-t border-yellow-500/20 text-center py-4 space-y-3">

                        <a href="/adminproductadd" className="block text-gray-300 hover:text-yellow-400">
                            Add Product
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
            <div className="px-4 py-6">
                <AdminProductsLists />
            </div>

        </div>
    )
}

export default AdminProductPage