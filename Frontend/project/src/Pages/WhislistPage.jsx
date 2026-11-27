import React, { useContext, useState } from 'react'
import WhislistItemShow from '../Components/WhislistItemShow'
import { UserContext } from '../Context/UserContext'
import { useNavigate } from 'react-router-dom'
import { AdminUserProductsContext } from '../Context/AdminUserProductContext'

const WhislistPage = () => {
  const { countCartitem } = useContext(AdminUserProductsContext)

  const navigate = useNavigate()

  const [open, setOpen] = useState(false)

  const handleNavigate = (path) => {
    navigate(path)
    setOpen(false)
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a]">

      <nav className="bg-black border-b border-yellow-500/20 shadow-xl sticky top-0 z-50">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex justify-between h-16 items-center">

            <div className="flex items-center gap-3">

              <button
                onClick={() => navigate('/main')}
                className="bg-yellow-500 text-black px-3 py-1 rounded-full font-semibold hover:bg-yellow-400 transition"
              >
                ← Back
              </button>

              <div className="text-yellow-400 text-2xl font-bold tracking-widest">
                TIME VERSE
              </div>

            </div>

            <div className="hidden md:flex space-x-8 text-gray-300 font-medium">

              <a href="/userOrder" className="hover:text-yellow-400 transition">
                My Orders
              </a>

              <a href="/main" className="hover:text-yellow-400 transition">
                Home
              </a>

              <div className="relative">

                <a href="/cart" className="hover:text-yellow-400 transition">
                  Cart
                </a>

                <span className="absolute -top-3 -right-4 bg-yellow-500 text-black text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                  {countCartitem}
                </span>

              </div>

            </div>
            <div className="md:hidden text-yellow-400 text-2xl">

              <button onClick={() => setOpen(!open)}>
                ☰
              </button>

            </div>

          </div>

        </div>

        {open && (

          <div className="md:hidden bg-black border-t border-yellow-500/20 py-4">

            <div className="flex flex-col items-center space-y-3 text-gray-300 font-medium">

              <button onClick={() => handleNavigate('/userOrder')}>
                My Orders
              </button>

              <hr className="w-1/2 border-yellow-500/20" />

              <button onClick={() => handleNavigate('/main')}>
                Home
              </button>

              <hr className="w-1/2 border-yellow-500/20" />

              <div className="relative">

                <button onClick={() => handleNavigate('/cart')}>
                  Cart
                </button>

                <span className="absolute -top-2 -right-4 bg-yellow-500 text-black text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                  {countCartitem}
                </span>

              </div>

              <hr className="w-1/2 border-yellow-500/20" />
            </div>

          </div>

        )}

      </nav>

      <div className="pt-6">
        <WhislistItemShow />
      </div>

    </div>
  )
}

export default WhislistPage