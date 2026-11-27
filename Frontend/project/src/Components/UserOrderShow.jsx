import React, { useContext } from 'react'
import { AdminUserProductsContext } from '../Context/AdminUserProductContext'
import Loading from '../Pages/Loading'
import NoOrdersUser from './NoOrderUser'

const UserOrderShow = () => {

    const { userOrders, cancelorder, loading } = useContext(AdminUserProductsContext)

    const ordercnacel = (id) => {
        cancelorder(id)
    }

    const statusColor = (status) => {
        if (status === "Processing") return "bg-yellow-500 text-black"
        if (status === "Shipped") return "bg-blue-500 text-white"
        if (status === "Out for Delivery") return "bg-purple-500 text-white"
        if (status === "Delivered") return "bg-green-500 text-white"
        return "bg-yellow-500 text-black"
    }

    if (userOrders.length === 0) {
        return <NoOrdersUser />
    }

    if (loading) {
        return <Loading />
    }

    return (
        <div className="min-h-screen bg-[#0a0a0a] px-4 py-6">

            <h1 className="text-3xl font-bold text-center text-yellow-400 mb-8 tracking-widest">
                MY ORDERS
            </h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                {
                    userOrders.map((item) => (
                        <div
                            key={item._id}
                            className="bg-[#111111] border border-yellow-500/20 rounded-2xl shadow-xl hover:shadow-yellow-500/10 transition-all duration-300 overflow-hidden"
                        >
                            <div className="flex gap-4 p-4">

                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-24 h-24 object-cover rounded-xl border border-yellow-500/20"
                                />

                                <div className="flex-1">

                                    <p className="text-yellow-400 font-semibold text-sm">
                                        {item.productitle}
                                    </p>

                                    <p className="text-gray-400 text-xs break-all mt-1">
                                        ID: {item._id}
                                    </p>

                                    <p className="text-white font-bold mt-2">
                                        Price: ₹{item.price}
                                    </p>

                                    <span className={`inline-block mt-2 px-3 py-1 text-xs font-semibold rounded-full ${statusColor(item.status)}`}>
                                        Status: {item.status}
                                    </span>

                                </div>
                            </div>

                            <div className="px-4 py-3 border-t border-yellow-500/10 text-sm text-gray-300">
                                <p className="text-yellow-400 font-semibold mb-2">
                                    Delivery Address
                                </p>

                                <p><span className="text-gray-400">Name:</span> {item.name}</p>
                                <p><span className="text-gray-400">Phone:</span> {item.mobilenumber}</p>
                                <p><span className="text-gray-400">City:</span> {item.city}</p>
                                <p><span className="text-gray-400">PIN:</span> {item.pin}</p>
                                <p><span className="text-gray-400">Landmark:</span> {item.landmark}</p>
                            </div>

                            <div className="px-4 py-3 border-t border-yellow-500/10 text-sm text-gray-300">

                                <div className="flex justify-between">
                                    <span>Quantity</span>
                                    <span className="text-white">{item.quantity}</span>
                                </div>

                                <div className="flex justify-between mt-1">
                                    <span>Total</span>
                                    <span className="text-yellow-400 font-semibold">
                                        ₹{item.totalprice}
                                    </span>
                                </div>

                                <div className="flex justify-between mt-1">
                                    <span>Payment</span>
                                    <span className="text-white">
                                        {item.paymentmethod}
                                    </span>
                                </div>
                            </div>

                            <div className="p-4">
                                <button
                                    onClick={() => ordercnacel(item._id)}
                                    className="w-full bg-red-600 text-white py-2 rounded-lg font-semibold hover:bg-red-700 transition"
                                >
                                    Cancel Order
                                </button>
                            </div>

                        </div>
                    ))
                }

            </div>
        </div>
    )
}

export default UserOrderShow