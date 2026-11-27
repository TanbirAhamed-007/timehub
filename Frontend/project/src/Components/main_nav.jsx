import React from 'react'

const main_nav = () => {
    return (
        <div>
            <nav className="sticky top-0 z-50 bg-[#050505]/95 backdrop-blur-xl border-b border-yellow-500/10">

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="h-[70px] flex items-center gap-4">

                        {/* LOGO */}
                        <div className="shrink-0">
                            <h1 className="text-xl sm:text-2xl font-bold tracking-[0.15em] text-yellow-400">
                                TIME VERSE
                            </h1>
                        </div>
                        <div className="hidden md:flex flex-1 max-w-lg mx-auto">

                            <div className="
                w-full
                flex items-center
                bg-[#111111]
                border border-white/10
                rounded-full
                px-4
                focus-within:border-yellow-500/50
                transition
              ">

                                <FiSearch className="text-gray-500 text-lg mr-2 shrink-0" />

                                <input
                                    type="text"
                                    placeholder="Search watches..."
                                    value={search}
                                    onChange={(e) => handleSearch(e.target.value)}
                                    className="
                    w-full
                    bg-transparent
                    py-2.5
                    outline-none
                    text-sm
                    text-white
                    placeholder:text-gray-600
                  "
                                />

                                {search && (
                                    <button
                                        onClick={() => handleSearch("")}
                                        className="text-gray-500 hover:text-white"
                                    >
                                        <FiX />
                                    </button>
                                )}

                            </div>

                        </div>

                        <div className="hidden md:flex items-center gap-6 shrink-0">

                            <a
                                href="/userOrder"
                                className="text-sm text-gray-300 hover:text-yellow-400 transition"
                            >
                                My Orders
                            </a>

                            <a
                                href="/whislist"
                                className="text-sm text-gray-300 hover:text-yellow-400 transition"
                            >
                                <span className="flex items-center gap-1">
                                    <AiFillHeart className="text-pink-500" />
                                    Wishlist
                                </span>
                            </a>

                            <div className="relative">

                                <a
                                    href="/cart"
                                    className="text-sm text-gray-300 hover:text-yellow-400 transition"
                                >
                                    <span className="flex items-center gap-1">
                                        <FaCartShopping />
                                        Cart
                                    </span>
                                </a>

                                <span className="
                  absolute
                  -top-3
                  -right-4
                  w-5 h-5
                  bg-yellow-500
                  text-black
                  text-[10px]
                  font-bold
                  rounded-full
                  flex items-center justify-center
                ">
                                    {countCartitem}
                                </span>

                            </div>

                            <button
                                onClick={LogOut}
                                className="
                  flex items-center gap-1
                  bg-yellow-500
                  text-black
                  px-4 py-2
                  rounded-full
                  text-sm
                  font-semibold
                  hover:bg-yellow-400
                  transition
                "
                            >
                                <IoLogOut />
                                Logout
                            </button>

                        </div>

                        <button
                            onClick={() => setOpen(!open)}
                            className="
                md:hidden
                ml-auto
                w-10 h-10
                flex items-center justify-center
                rounded-lg
                border border-yellow-500/20
                bg-yellow-500/5
                text-yellow-400
                text-xl
              "
                        >
                            {open ? <FiX /> : <FiMenu />}
                        </button>

                    </div>

                </div>

                {open && (
                    <div className="
            md:hidden
            border-t
            border-yellow-500/10
            bg-[#080808]
          ">

                        <div className="px-5 py-4 flex flex-col">

                            <button
                                onClick={() => handleNavigate('/userOrder')}
                                className="
                  py-3
                  text-left
                  text-gray-300
                  hover:text-yellow-400
                  transition
                "
                            >
                                My Orders
                            </button>

                            <div className="h-px bg-white/5" />

                            <button
                                onClick={() => handleNavigate('/whislist')}
                                className="
                  py-3
                  text-left
                  text-gray-300
                  hover:text-yellow-400
                  transition
                  flex items-center gap-2
                "
                            >
                                <AiFillHeart className="text-pink-500" />
                                Wishlist
                            </button>

                            <div className="h-px bg-white/5" />

                            <button
                                onClick={() => handleNavigate('/cart')}
                                className="
                  py-3
                  text-left
                  text-gray-300
                  hover:text-yellow-400
                  transition
                  flex items-center gap-2
                "
                            >
                                <FaCartShopping />
                                Cart

                                <span className="
                  w-5 h-5
                  bg-yellow-500
                  text-black
                  text-[10px]
                  font-bold
                  rounded-full
                  flex items-center justify-center
                ">
                                    {countCartitem}
                                </span>
                            </button>

                            <div className="h-px bg-white/5" />

                            <button
                                onClick={() => {
                                    LogOut()
                                    setOpen(false)
                                }}
                                className="
                  py-3
                  text-left
                  text-red-500
                  flex items-center gap-2
                "
                            >
                                <IoLogOut />
                                Logout
                            </button>

                        </div>

                    </div>
                )}

            </nav>
            <div className="
        md:hidden
        sticky
        top-[70px]
        z-40
        bg-[#050505]/95
        backdrop-blur-xl
        border-b
        border-yellow-500/10
        px-4
        py-3
      ">

                <div className="
          flex
          items-center
          bg-[#111111]
          border
          border-white/10
          rounded-xl
          px-3
          focus-within:border-yellow-500/50
          transition
        ">

                    <FiSearch className="text-gray-500 text-lg mr-2 shrink-0" />

                    <input
                        type="text"
                        placeholder="Search watches..."
                        value={search}
                        onChange={(e) => handleSearch(e.target.value)}
                        className="
              w-full
              bg-transparent
              py-3
              outline-none
              text-sm
              text-white
              placeholder:text-gray-600
            "
                    />

                    {search && (
                        <button
                            onClick={() => handleSearch("")}
                            className="text-gray-500 hover:text-white ml-2"
                        >
                            <FiX />
                        </button>
                    )}

                </div>

            </div>
        </div>
    )
}

export default main_nav
