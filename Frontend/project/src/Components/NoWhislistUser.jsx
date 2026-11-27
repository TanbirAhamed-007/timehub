import React from "react";
import { useNavigate } from "react-router-dom";

const NoWishlistUser = () => {
    const navigate = useNavigate();

    return (
        <div className="h-[80vh] flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">

            <div className="flex flex-col items-center text-center">
                <div className="text-7xl mb-6 animate-bounce">
                    💔
                </div>
                <h1 className="text-2xl font-bold">
                    Your Wishlist is Empty
                </h1>
                <p className="text-gray-400 mt-2 max-w-sm">
                    Save your favorite products here and come back anytime ❤️
                </p>
                <button
                    onClick={() => navigate("/main")}
                    className="mt-6 px-6 py-2 bg-yellow-400 text-black rounded-lg hover:scale-105 transition"
                >
                    Explore Products
                </button>

            </div>
        </div>
    );
};

export default NoWishlistUser;