import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AiOutlineHeart, AiFillHeart } from 'react-icons/ai';
import { UserContext } from '../Context/UserContext';
import { AdminUserProductsContext } from '../Context/AdminUserProductContext';
import { FaCartShopping, FaCheck } from "react-icons/fa6";
import Loading from '../Pages/Loading';

const UserProductShow = ({ data }) => {
  const {
    whislistitem,
    whislistProduct,
    CartProduct,
    cartitem,
    cartLoading,
    whislistLoading
  } = useContext(AdminUserProductsContext)

  const navigate = useNavigate()

  const buyNow = async (item) => {
    const id = item._id
    await navigate(`/buynow/${id}`)
  }

  const whislist = async (item) => {
    const id = item._id
    await whislistProduct(id)
  }

  const view = async (item) => {
    const id = item._id
    await navigate(`/view/${id}`)
  }

  const cart = async (item) => {
    const id = item._id
    await CartProduct(id)
  }

  if (cartLoading) {
    return <Loading />
  }

  if (whislistLoading) {
    return <Loading />
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">

        {data.map((item) => {
          const added = whislistitem.find((p) => p.itemid === item._id)

          const cartAdded = cartitem.find((p) => p.itemid === item._id)

          return (
            <div
              key={item._id}
              className="group relative bg-[#111111] border border-yellow-500/20 rounded-2xl overflow-hidden shadow-xl hover:shadow-yellow-500/20 transition-all duration-500 hover:-translate-y-2"
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <span className="absolute top-4 left-4 bg-yellow-500 text-black text-xs font-bold px-3 py-1 rounded-full">
                  NEW
                </span>

                <button
                  onClick={() => whislist(item)}
                  className="absolute top-4 right-4 text-2xl transition-colors duration-300"
                >
                  {added ? (
                    <AiFillHeart className="text-pink-600" />
                  ) : (
                    <AiOutlineHeart className="text-pink-600" />
                  )}
                </button>

                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <button
                    onClick={() => view(item)}
                    className="w-full bg-yellow-500 text-black py-2 rounded-lg font-semibold hover:bg-yellow-400 transition"
                  >
                    View Product
                  </button>
                </div>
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

                <div className="flex gap-3 mt-4">

                  <button
                    onClick={() => buyNow(item)}
                    className="flex-1 bg-yellow-500 text-black py-2 rounded-lg font-semibold hover:bg-yellow-400 transition"
                  >
                    Buy Now
                  </button>

                  <button
                    onClick={() => cart(item)}
                    className={`flex-1 border py-2 rounded-lg font-semibold transition flex items-center justify-center gap-2
                      ${cartAdded
                        ? 'border-green-500 text-green-400 bg-green-500/10'
                        : 'border-yellow-500 text-yellow-400 hover:bg-yellow-500 hover:text-black'
                      }`}
                  >
                    {cartAdded ? (
                      <>
                        <FaCartShopping />
                        <FaCheck className="text-xs" />
                      </>
                    ) : (
                      <>
                        <FaCartShopping />
                        Cart
                      </>
                    )}
                  </button>

                </div>

              </div>
            </div>
          )
        })}

      </div>
    </div>
  )
}

export default UserProductShow