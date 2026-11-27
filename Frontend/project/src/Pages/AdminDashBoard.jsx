import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AdminUserProductsContext } from '../Context/AdminUserProductContext'
import { UserContext } from '../Context/UserContext'
import Loading from './Loading'

const AdminDashboardPage = () => {

    const { orderCount, productCount, usercount } = useContext(AdminUserProductsContext)
    const { LogOut, logoutLoading } = useContext(UserContext)

    if (logoutLoading) {
        return <Loading />
    }
    const navigate = useNavigate()

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">

                <h1 className="text-2xl sm:text-3xl font-bold text-yellow-400 tracking-widest">
                    ADMIN DASHBOARD
                </h1>

                <button
                    onClick={LogOut}
                    className="bg-yellow-500 text-black px-4 sm:px-5 py-2 rounded-full font-semibold hover:bg-yellow-400 transition w-full sm:w-auto"
                >
                    Logout
                </button>

            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">

                <div className="bg-black border border-yellow-500/20 p-5 sm:p-6 rounded-xl shadow-xl">
                    <h2 className="text-gray-400 text-sm sm:text-base">Total Products</h2>
                    <p className="text-2xl sm:text-3xl font-bold text-yellow-400 mt-2">
                        {productCount}
                    </p>
                </div>

                <div className="bg-black border border-yellow-500/20 p-5 sm:p-6 rounded-xl shadow-xl">
                    <h2 className="text-gray-400 text-sm sm:text-base">Total Orders</h2>
                    <p className="text-2xl sm:text-3xl font-bold text-yellow-400 mt-2">
                        {orderCount}
                    </p>
                </div>

                <div className="bg-black border border-yellow-500/20 p-5 sm:p-6 rounded-xl shadow-xl">
                    <h2 className="text-gray-400 text-sm sm:text-base">Total Users</h2>
                    <p className="text-2xl sm:text-3xl font-bold text-yellow-400 mt-2">
                        {usercount}
                    </p>
                </div>

            </div>

            <div className="mt-8 sm:mt-10">
                <h2 className="text-lg sm:text-xl font-semibold text-yellow-400 mb-4">
                    Quick Actions
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">

                    <button
                        onClick={() => navigate('/adminproductadd')}
                        className="bg-yellow-500 text-black py-3 rounded-xl font-semibold hover:bg-yellow-400 transition w-full"
                    >
                        Add Products
                    </button>

                    <button
                        onClick={() => navigate('/AdminProductPage')}
                        className="bg-black border border-yellow-500/30 py-3 rounded-xl hover:bg-yellow-500/10 transition w-full"
                    >
                        View Products
                    </button>

                    <button
                        onClick={() => navigate('/adminorderpage')}
                        className="bg-black border border-yellow-500/30 py-3 rounded-xl hover:bg-yellow-500/10 transition w-full"
                    >
                        View Orders
                    </button>

                </div>
            </div>

        </div>
    )
}

export default AdminDashboardPage