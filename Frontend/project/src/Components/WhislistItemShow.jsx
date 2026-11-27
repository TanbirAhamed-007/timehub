import React, { useContext } from 'react'
import { AiFillHeart, AiOutlineHeart } from 'react-icons/ai'
import { useNavigate } from 'react-router-dom'
import { AdminUserProductsContext } from '../Context/AdminUserProductContext'
import Loading from '../Pages/Loading'
import NoWishlistUser from './NoWhislistUser'

const WhislistItemShow = () => {
    const navigate = useNavigate()
    const { whislistitemshow, whislistitem, removewhislitsitem, loading } = useContext(AdminUserProductsContext)

    const buyNow = async (item) => {
        const id = item.itemid
        await navigate(`/buynow/${id}`)
    }

    const removewhislist = async (item) => {
        removewhislitsitem(item._id)
    }
    if (loading) {
        return <Loading />
    }
    if (whislistitemshow.length === 0) {
        return <NoWishlistUser />
    }
    return (
        <div className="min-h-screen bg-[#0a0a0a] px-4 py-6">
            <h1 className="text-3xl font-bold text-center text-yellow-400 mb-8 tracking-widest">
                MY WISHLIST
            </h1>
            <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">

                {whislistitemshow.map((item) => {
                    const added = whislistitem?.some((p) => p.itemid === item.itemid)

                    return (
                        <div
                            key={item._id}
                            className="group relative bg-[#111111] border border-yellow-500/20 rounded-2xl overflow-hidden shadow-xl hover:shadow-yellow-500/20 transition-all duration-500 hover:-translate-y-2"
                        >
                            <div className="relative h-80 overflow-hidden">

                                <img
                                    src={item.image}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                <span className="absolute top-4 left-4 bg-yellow-500 text-black text-xs font-bold px-3 py-1 rounded-full">
                                    NEW
                                </span>
                                <button
                                    className="absolute top-4 right-4 text-2xl"
                                    onClick={() => removewhislist(item)}
                                >
                                    {added ? (
                                        <AiFillHeart className="text-pink-600" />
                                    ) : (
                                        <AiOutlineHeart className="text-pink-600" />
                                    )}
                                </button>
                            </div>
                            <div className="p-5 text-white">

                                <h3 className="text-lg font-bold text-yellow-400">
                                    {item.title}
                                </h3>

                                <p className="text-gray-400 text-sm mt-1 line-clamp-2">
                                    {item.description}
                                </p>

                                <p className="text-gray-500 text-sm mt-1">
                                    Brand: {item.brand}
                                </p>

                                <p className="text-xl font-bold text-white mt-2">
                                    ₹{item.price}
                                </p>
                                <button
                                    onClick={() => buyNow(item)}
                                    className="mt-4 w-full bg-yellow-500 text-black py-2 rounded-lg font-semibold hover:bg-yellow-400 transition"
                                >
                                    Buy Now
                                </button>

                            </div>

                        </div>
                    )
                })}

            </div>
        </div>
    )
}

export default WhislistItemShow