import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const OrderSuccessModal = ({ cancelorderanimation }) => {
    useEffect(() => {
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = "auto";
        };
    }, []);

    const navigate = useNavigate()
    const continueShopping = () => {
        navigate('/main')
        cancelorderanimation()
    }
    return (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-30 flex items-center justify-center">
            <div className="bg-white w-11/12 sm:w-96 p-6 rounded-xl shadow-lg relative animate-fadeIn">
                <button
                    onClick={cancelorderanimation}
                    className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-xl font-bold"
                >
                    &times;
                </button>
                <div className="bg-green-500 w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-4 animate-bounce">
                    <svg
                        className="w-10 h-10 text-white"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                </div>

                <h2 className="text-2xl font-bold mb-2 text-center">
                    Order Placed Successfully!
                </h2>
                <p className="text-gray-600 text-center mb-6">
                    Thank you for your purchase. Your order is being processed.
                </p>
                <div className="flex justify-center">
                    <button
                        onClick={continueShopping}
                        className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
                    >
                        Continue Shopping

                    </button>
                </div>
            </div>
        </div>
    );
};

export default OrderSuccessModal;