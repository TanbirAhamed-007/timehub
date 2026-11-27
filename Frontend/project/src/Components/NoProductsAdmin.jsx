import React from "react";
import { useNavigate } from "react-router-dom";

const NoProductsAdmin = () => {
    const navigate = useNavigate();

    return (
        <div className="w-full h-full flex items-center justify-center">

            <div className="w-full max-w-md border border-yellow-500/30 rounded-2xl p-6 bg-[#111111] shadow-2xl text-center">
                <div className="text-7xl mb-4 animate-bounce">
                    📦
                </div>
                <h1 className="text-2xl font-bold text-yellow-400">
                    No Products Added Yet
                </h1>
                <p className="text-gray-400 mt-2 text-sm">
                    You haven’t added any products yet.
                    Start adding products to see them here 🚀
                </p>
                <button
                    onClick={() => navigate('/adminproductadd')}
                    className="mt-6 w-full bg-yellow-500 text-black px-4 py-2 rounded-full font-semibold hover:bg-yellow-400 transition"
                >
                    Add Product
                </button>

            </div>

        </div>
    );
};

export default NoProductsAdmin;