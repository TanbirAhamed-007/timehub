import React from "react";
import { useNavigate } from "react-router-dom";

const NoOrders = () => {
  const navigate = useNavigate();

  return (
    <div className="h-[80vh] flex items-center justify-center bg-gray-900 text-white">
      
      <div className="flex flex-col items-center">
        <div className="text-7xl animate-bounce mb-6">
          📦
        </div>
        <h1 className="text-2xl font-bold">
          No Orders Yet
        </h1>
        <p className="text-gray-400 mt-2 text-center max-w-sm">
          Looks like no one has placed an order yet.
        </p>
        <button
          onClick={() => navigate("/adminproductpage")}
          className="mt-6 px-6 py-2 bg-yellow-400 text-black rounded-lg hover:scale-105 transition"
        >
          Manage Products
        </button>

      </div>
    </div>
  );
};

export default NoOrders;