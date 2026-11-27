import React, { useContext, useState } from 'react'
import { AdminUserProductsContext } from '../Context/AdminUserProductContext'
import Loading from '../Pages/Loading'
import NoOrders from './NoOrders'

const AdminOrderLists = () => {

    const { orders, loading, UpdateOrderStatus } = useContext(AdminUserProductsContext)

    const [statusChange, setstatusChange] = useState({})

    if (loading) {
        return <Loading />
    }

    if (orders.length === 0) {
        return <NoOrders />
    }

    const statusColor = (status) => {
        if (status === "Processing") return "text-yellow-400"
        if (status === "Shipped") return "text-blue-400"
        if (status === "Out for Delivery") return "text-purple-400"
        if (status === "Delivered") return "text-green-400"
        return "text-yellow-400"
    }

    return (
        <div className="min-h-screen bg-[#0a0a0a] px-4 py-6">

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                {orders.map((item) => {

                    const currentStatus = item.status || "Processing"
                    const selectedStatus = statusChange[item._id] || currentStatus

                    return (
                        <div
                            key={item._id}
                            className="bg-black border border-yellow-500/20 rounded-2xl shadow-xl p-5 text-white hover:scale-[1.02] transition"
                        >

                            <div className="flex gap-4 items-center mb-4">

                                <img
                                    src={item.image}
                                    className="w-20 h-20 object-cover rounded-lg border border-yellow-500/20"
                                    alt={item.productitle}
                                />

                                <div>
                                    <h2 className="text-yellow-400 font-bold text-lg">
                                        {item.productitle}
                                    </h2>

                                    <p className="text-gray-400 text-sm">
                                        User Order Details
                                    </p>
                                </div>

                            </div>

                            <div className="text-sm space-y-1 text-gray-300">

                                <p><span className="text-yellow-400">User Id:</span> {item.userid}</p>
                                <p><span className="text-yellow-400">Product Id:</span> {item.productid}</p>
                                <p><span className="text-yellow-400">Name:</span> {item.name}</p>
                                <p><span className="text-yellow-400">Mobile:</span> {item.mobilenumber}</p>
                                <p><span className="text-yellow-400">Email:</span> {item.email}</p>
                                <p><span className="text-yellow-400">City:</span> {item.city}</p>
                                <p><span className="text-yellow-400">Pin:</span> {item.pin}</p>
                                <p><span className="text-yellow-400">Landmark:</span> {item.landmark}</p>

                                <div className="pt-2 border-t border-yellow-500/20 mt-2">

                                    <p>
                                        <span className="text-yellow-400">Price:</span> ₹{item.price}
                                    </p>

                                    <p>
                                        <span className="text-yellow-400">Quantity:</span> {item.quantity}
                                    </p>

                                    <p className="text-lg font-bold text-yellow-400">
                                        Total: ₹{item.totalprice}
                                    </p>

                                </div>

                                {/* Order Status */}

                                <div className="pt-3 mt-3 border-t border-yellow-500/20">

                                    <p className="text-yellow-400 font-semibold mb-2">
                                        Order Status
                                    </p>

                                    <select
                                        value={selectedStatus}
                                        onChange={(e) => setstatusChange({
                                            ...statusChange,
                                            [item._id]: e.target.value
                                        })}
                                        className={`w-full bg-[#111] border border-yellow-500/30 rounded-lg p-2 outline-none ${statusColor(selectedStatus)}`}
                                    >

                                        <option value="Processing">Processing</option>
                                        <option value="Shipped">Shipped</option>
                                        <option value="Out for Delivery">Out for Delivery</option>
                                        <option value="Delivered">Delivered</option>

                                    </select>

                                    {/* Update Button */}

                                    {selectedStatus !== currentStatus && (

                                        <button
                                            onClick={() => UpdateOrderStatus(item._id, selectedStatus)}
                                            className="w-full mt-3 bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-2 rounded-lg transition"
                                        >
                                            Update Status
                                        </button>

                                    )}

                                </div>

                            </div>

                        </div>
                    )
                })}

            </div>

        </div>
    )
}

export default AdminOrderLists