import React from "react";
import { useNavigate } from "react-router-dom";

const NoOrdersUser = () => {
    const navigate = useNavigate();

    return (
        <div className="h-[80vh] flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">

            <div className="flex flex-col items-center text-center">
                <div className="text-7xl animate-bounce mb-6">
                    📦
                </div>
                <h1 className="text-2xl font-bold">
                    No Orders Yet
                </h1>
                <p className="text-gray-400 mt-2 max-w-sm">
                    You haven’t placed any orders yet.  
                    Let’s find something you’ll love ❤️
                </p>
                <button
                    onClick={() => navigate("/main")}
                    className="mt-6 px-6 py-2 bg-yellow-400 text-black rounded-lg hover:scale-105 transition"
                >
                    Start Shopping
                </button>

            </div>
        </div>
    );
};

export default NoOrdersUser;