import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AdminUserProductsContext } from '../Context/AdminUserProductContext'
import NoCartUser from '../Components/NoCartUser'
import Loading from './Loading'

const CartPage = () => {
  const { cartitem, RemoveCartItem, cartRemoveLoading } = useContext(AdminUserProductsContext)
  const navigate = useNavigate()

  const [quantities, setQuantities] = useState({})

  const remove = async (item) => {

    const id = item._id
    await RemoveCartItem(id)
  }
  if (cartRemoveLoading) {
    return <Loading />
  }
  const increaseQty = (id) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: (prev[id] || 1) + 1
    }))
  }

  const decreaseQty = (id) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: prev[id] > 1 ? prev[id] - 1 : 1
    }))
  }

  if (cartitem.length === 0) {
    return <NoCartUser />
  }

  let totalprice = 0

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex justify-center px-3 sm:px-4 py-6">
      <div className="w-full max-w-3xl border border-yellow-500/30 rounded-2xl p-4 sm:p-6 bg-[#111111] shadow-2xl">

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-6">

          <button
            onClick={() => navigate('/main')}
            className="w-full sm:w-auto bg-yellow-500 text-black px-4 py-2 rounded-full font-semibold hover:bg-yellow-400 transition"
          >
            ← Back
          </button>

          <h1 className="text-xl sm:text-2xl font-bold text-yellow-400 tracking-widest text-center">
            MY CART
          </h1>

          <div className="hidden sm:block w-16"></div>

        </div>

        <div className="space-y-4">

          {cartitem.map((item) => {
            const qty = quantities[item._id] || 1
            totalprice += Number(item.price) * qty

            return (
              <div
                key={item._id}
                className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 border border-yellow-500/20 p-3 sm:p-4 rounded-xl bg-black/40"
              >
                <img
                  src={item.image}
                  className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-lg border border-yellow-500/20"
                />

                <div className="flex-1 text-white text-center sm:text-left">

                  <h2 className="font-semibold text-yellow-400 break-words">
                    {item.title}
                  </h2>

                  <p className="text-gray-300">
                    ₹ {item.price}
                  </p>

                  <div className="flex items-center justify-center sm:justify-start gap-3 mt-2">

                    <button
                      onClick={() => decreaseQty(item._id)}
                      className="px-3 py-1 bg-yellow-500 text-black rounded"
                    >
                      -
                    </button>

                    <span>{qty}</span>

                    <button
                      onClick={() => increaseQty(item._id)}
                      className="px-3 py-1 bg-yellow-500 text-black rounded"
                    >
                      +
                    </button>

                  </div>

                </div>

                <button
                  onClick={() => remove(item)}
                  className="w-full sm:w-auto bg-red-600 text-white px-3 py-2 rounded-lg hover:bg-red-700 transition"
                >
                  Remove
                </button>

              </div>
            )
          })}

        </div>

        <div className="mt-6 text-center sm:text-right border-t border-yellow-500/20 pt-4">
          <h2 className="text-lg sm:text-xl font-bold text-white">
            Total Price:{" "}
            <span className="text-yellow-400">
              ₹ {totalprice}
            </span>
          </h2>

          <button
            onClick={() => alert("We Are Working On It")}
            className="mt-4 w-full sm:w-auto bg-green-500 text-black px-6 py-3 rounded-full font-semibold hover:bg-green-400 transition"
          >
            Place Order
          </button>
        </div>

      </div>
    </div>
  )
}

export default CartPage