import React, { useContext, useState } from 'react'
import UserProductShow from '../Components/UserProductShow'
import { UserContext } from '../Context/UserContext'
import { useNavigate } from 'react-router-dom'
import { AdminUserProductsContext } from '../Context/AdminUserProductContext'
import { FaCartShopping } from "react-icons/fa6";
import { AiFillHeart } from 'react-icons/ai'
import { IoLogOut } from "react-icons/io5";
import FooterHero from '../Components/FooterHero'
import Loading from './Loading'

const MainPage = () => {

  const {
    show,
    countCartitem,
    SearchProductsShow,
    searchProduct,
    searchLoading
  } = useContext(AdminUserProductsContext)

  const { LogOut, logoutLoading } = useContext(UserContext)

  if (logoutLoading) {
    return <Loading />
  }
  const navigate = useNavigate()

  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState("")

  const handleNavigate = (path) => {
    navigate(path)
    setOpen(false)
  }

  const handleSearch = (value) => {
    setSearch(value)
    SearchProductsShow(value)
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a]">

      {/* Navbar */}
      <nav className="bg-black border-b border-yellow-500/30 shadow-xl sticky top-0 z-50">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex justify-between h-16 items-center">

            <div className="text-yellow-400 text-2xl font-bold tracking-widest">
              TIME VERSE
            </div>

            <div className="hidden md:flex space-x-8 text-gray-300 font-medium">

              <a href="/userOrder" className="hover:text-yellow-400 transition">
                My Orders
              </a>

              <a href="/whislist" className="hover:text-yellow-400 transition">
                <span className='flex justify-center items-center gap-1'>
                  <AiFillHeart className='text-pink-500' /> Whislist
                </span>
              </a>

              <div className="relative">

                <a href="/cart" className="hover:text-yellow-400 transition">
                  <span className='flex justify-center items-center gap-1'>
                    <FaCartShopping /> Cart
                  </span>
                </a>

                <span className="absolute -top-3 -right-4 bg-yellow-500 text-black text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                  {countCartitem}
                </span>

              </div>

            </div>

            <div className="hidden md:block">

              <button
                onClick={LogOut}
                className="bg-yellow-500 text-black px-5 py-2 rounded-full font-semibold hover:bg-yellow-400 transition"
              >
                <span className='flex justify-center items-center gap-1'>
                  <IoLogOut /> Logout
                </span>
              </button>

            </div>

            <div className="md:hidden text-yellow-400 text-2xl">

              <button onClick={() => setOpen(!open)}>
                ☰
              </button>

            </div>

          </div>

        </div>

        {/* Mobile Menu */}
        {open && (

          <div className="md:hidden bg-black border-t border-yellow-500/20 py-4">

            <div className="flex flex-col items-center space-y-3 text-gray-300">

              <button onClick={() => handleNavigate('/userOrder')}>
                My Orders
              </button>

              <hr className="w-1/2 border-yellow-500/20" />

              <button onClick={() => handleNavigate('/whislist')}>
                Wishlist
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

              <button
                onClick={() => {
                  LogOut()
                  setOpen(false)
                }}
                className="text-red-500"
              >
                Logout
              </button>

            </div>

          </div>

        )}

      </nav>
      <div className="sticky top-16 z-40 bg-[#0a0a0a] border-b border-yellow-500/10 py-3">

        <div className="max-w-3xl mx-auto px-4">

          <div className="flex">

            <input
              type="text"
              placeholder="Search watches..."
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full bg-[#111111] border border-yellow-500/30 text-white px-4 py-3 rounded-xl focus:outline-none"
            />

          </div>

        </div>

      </div>
      <div className="px-4 py-6">

        {search.trim() !== "" ? (

          searchLoading ? (
            <div className="flex flex-col justify-center items-center py-16">

              <div className="w-10 h-10 border-4 border-yellow-500/30 border-t-yellow-400 rounded-full animate-spin"></div>

              <p className="text-yellow-400 mt-4 text-lg">
                Searching Products...
              </p>

            </div>

          ) : searchProduct.length > 0 ? (
            <UserProductShow data={searchProduct} />

          ) : (

            // Product Not Found
            <div className="text-center text-white py-10">

              <h2 className="text-2xl font-semibold">
                Product Not Found
              </h2>

              <p className="text-gray-400 mt-2">
                No products found for "{search}"
              </p>

            </div>

          )

        ) : (
          <UserProductShow data={show} />

        )}

      </div>
      <div>
        <FooterHero />
      </div>

    </div>
  )
}

export default MainPage