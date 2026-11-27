import React from "react";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const navigate = useNavigate();

  const watches = [
    {
      id: 1,
      name: "Royal Black",
      price: "1499",
      image:
        "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRnXBqawL2PDTvkBx3fDM2pKgMThsvzOVn3qKM1g5dyfFff4UwRBNLUsrLn-8AeNoOXs9hjCQalTRDTg9Noy4tpTe1BepVCrWKSh6SGqDWKZ2wUcI7n3KHXdA&usqp=CAc",
      tag: "Best Seller",
    },
    {
      id: 2,
      name: "Silver Storm",
      price: "399",
      image:
        "https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=1200&auto=format&fit=crop",
      tag: "New",
    },
    {
      id: 3,
      name: "Golden Edge",
      price: "799",
      image:
        "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?q=80&w=1200&auto=format&fit=crop",
      tag: "Luxury",
    },
    {
      id: 4,
      name: "Ocean Blue",
      price: "499",
      image:
        "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?q=80&w=1200&auto=format&fit=crop",
      tag: "Popular",
    },
    {
      id: 5,
      name: "Diamond Pro",
      price: "999",
      image:
        "https://images.unsplash.com/photo-1524592094714-0f0654e20314?q=80&w=1200&auto=format&fit=crop",
      tag: "Premium",
    },
    {
      id: 6,
      name: "Classic Steel",
      price: "349",
      image:
        "https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?q=80&w=1200&auto=format&fit=crop",
      tag: "Classic",
    },
  ];

  return (
    <div className="bg-[#0a0a0a] text-white overflow-hidden">
      <section className="min-h-screen relative flex items-center justify-center text-center px-6 md:px-16">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=1600&auto=format&fit=crop"
            alt=""
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="absolute inset-0 bg-black/75"></div>
        <div className="relative z-10 max-w-4xl">

          <p className="uppercase tracking-[10px] text-yellow-500 mb-5 text-sm md:text-base">
            Luxury Collection
          </p>

          <h1 className="text-5xl md:text-8xl font-black leading-tight mb-8">
            TIMEVERSE
          </h1>

          <p className="text-gray-300 text-lg md:text-2xl leading-relaxed mb-10 max-w-3xl mx-auto">
            Discover premium luxury watches crafted for elegance,
            precision and timeless fashion. Experience modern style
            with the finest collection of watches.
          </p>
          <div className="flex items-center justify-center gap-5 flex-wrap">

            <button
              onClick={() => navigate("/signup")}
              className="bg-yellow-500 text-black px-8 py-4 rounded-full font-bold hover:bg-yellow-400 hover:scale-105 transition duration-300"
            >
              Explore Now
            </button>

            <button
              onClick={() => navigate("/about")}
              className="border border-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-black transition duration-300"
            >
              About Brand
            </button>

          </div>
          <div className="grid grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto">

            <div>
              <h2 className="text-3xl md:text-4xl font-black text-yellow-500">
                10K+
              </h2>

              <p className="text-gray-400 mt-2">
                Customers
              </p>
            </div>

            <div>
              <h2 className="text-3xl md:text-4xl font-black text-yellow-500">
                500+
              </h2>

              <p className="text-gray-400 mt-2">
                Luxury Watches
              </p>
            </div>

            <div>
              <h2 className="text-3xl md:text-4xl font-black text-yellow-500">
                4.9★
              </h2>

              <p className="text-gray-400 mt-2">
                Ratings
              </p>
            </div>

          </div>

        </div>
      </section>
      <section className="py-24 px-6 md:px-16 bg-[#111111]">

        <div className="text-center mb-16">

          <p className="uppercase tracking-[6px] text-yellow-500 mb-3">
            Premium Collection
          </p>

          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            Featured Products
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto">
            Explore our handpicked premium luxury watches designed
            for elegance, style and timeless performance.
          </p>

        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">

          {watches.map((watch) => (
            <div
              key={watch.id}
              className="group bg-[#1a1a1a] rounded-[30px] overflow-hidden border border-gray-800 hover:border-yellow-500 transition duration-500 hover:-translate-y-3"
            >

              <div className="relative overflow-hidden">

                <img
                  src={watch.image}
                  alt={watch.name}
                  className="w-full h-[380px] object-cover group-hover:scale-110 transition duration-700"
                />

                <div className="absolute top-4 left-4 bg-yellow-500 text-black text-sm px-4 py-1 rounded-full font-bold">
                  {watch.tag}
                </div>

                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition"></div>

              </div>

              <div className="p-7">

                <div className="flex justify-between items-center mb-3">

                  <h3 className="text-2xl font-bold">
                    {watch.name}
                  </h3>

                  <span className="text-yellow-500 text-lg">
                    ★ 4.9
                  </span>

                </div>

                <p className="text-gray-400 mb-6">
                  Premium luxury watch crafted for modern elegance.
                </p>

                <div className="flex items-center justify-between">

                  <p className="text-3xl font-bold text-white">
                    ₹{watch.price}
                  </p>

                  <button
                    onClick={() => navigate("/login")}
                    className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-yellow-500 transition"
                  >
                    Buy Now
                  </button>

                </div>

              </div>
            </div>
          ))}
        </div>

      </section>
      <section className="py-24 px-6 md:px-16 bg-[#0f0f0f]">

        <div className="grid md:grid-cols-2 gap-14 items-center">

          <div>

            <p className="uppercase tracking-[5px] text-yellow-500 mb-4">
              Premium Experience
            </p>

            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              Crafted For Luxury
            </h2>

            <p className="text-gray-400 text-lg mb-8">
              Premium materials, elegant craftsmanship and timeless precision.
            </p>

            <div className="space-y-4 text-lg">

              <div>✔ Premium Materials</div>
              <div>✔ Elegant Design</div>
              <div>✔ Long Lasting Quality</div>

            </div>

          </div>

          <img
            src="https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?q=80&w=1200&auto=format&fit=crop"
            alt=""
            className="rounded-[40px] h-[650px] w-full object-cover"
          />

        </div>

      </section>
      <footer className="bg-black py-14 px-6 md:px-16 border-t border-gray-800">

        <div className="grid md:grid-cols-3 gap-10">

          <div>

            <h2 className="text-3xl font-bold mb-4">
              TimeVerse
            </h2>

            <p className="text-gray-400">
              Luxury watches designed for elegance and timeless style.
            </p>

          </div>

          <div>

            <h3 className="text-xl font-semibold mb-4">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-400">

              <li
                onClick={() => navigate("/")}
                className="cursor-pointer hover:text-white"
              >
                Home
              </li>

              <li
                onClick={() => navigate("/about")}
                className="cursor-pointer hover:text-white"
              >
                About
              </li>

              <li
                onClick={() => navigate("/login")}
                className="cursor-pointer hover:text-white"
              >
                Login
              </li>

            </ul>

          </div>

          <div>

            <h3 className="text-xl font-semibold mb-4">
              Contact
            </h3>

            <p className="text-gray-400">
              support@timeverse.com
            </p>

            <p className="text-gray-400 mt-2">
              +91 9876543210
            </p>

          </div>

        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-500">
          © 2026 TimeVerse. All rights reserved.
        </div>

      </footer>

    </div>
  );
};

export default HomePage;