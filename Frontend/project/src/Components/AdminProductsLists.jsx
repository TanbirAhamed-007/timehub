import React, { useContext } from 'react'
import { AdminUserProductsContext } from '../Context/AdminUserProductContext'
import Loading from '../Pages/Loading'
import NoProductsAdmin from './NoProductsAdmin'

const AdminProductsLists = () => {

    const { products, deleteModal, openUpdateModal, loading } = useContext(AdminUserProductsContext)

    const deleteitem = (id) => {
        deleteModal(id)
    }

    const editItem = (item) => {
        openUpdateModal(item)
    }
    if (loading) {
        return <Loading />
    }
    if (products.length === 0) {
        return <NoProductsAdmin />
    }

    return (
        <div className="min-h-screen bg-[#0a0a0a] px-4 py-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

                {products.map((item) => (
                    <div
                        key={item._id}
                        className="bg-black border border-yellow-500/20 rounded-2xl shadow-xl overflow-hidden flex flex-col justify-between hover:scale-[1.02] transition"
                    >
                        <div className="flex justify-center p-6">
                            <img
                                src={item.image}
                                className="w-40 h-40 object-contain"
                            />
                        </div>
                        <div className="px-5 pb-5 text-white">

                            <h3 className="text-lg font-bold text-yellow-400">
                                {item.title}
                            </h3>

                            <p className="text-gray-400 text-sm mt-1 line-clamp-2">
                                {item.description}
                            </p>

                            <p className="text-gray-500 text-sm mt-2">
                                Brand: <span className="text-gray-300">{item.brand}</span>
                            </p>

                            <p className="text-xl font-bold text-yellow-400 mt-2">
                                ₹ {item.price}
                            </p>
                            <div className="flex gap-3 mt-4">

                                <button
                                    onClick={() => editItem(item)}
                                    className="flex-1 bg-yellow-500 text-black py-2 rounded-lg font-semibold hover:bg-yellow-400"
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() => deleteitem(item._id)}
                                    className="flex-1 bg-red-600 text-white py-2 rounded-lg font-semibold hover:bg-red-700"
                                >
                                    Delete
                                </button>

                            </div>

                        </div>
                    </div>
                ))}

            </div>
        </div>
    )
}

export default AdminProductsLists