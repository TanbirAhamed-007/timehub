import React from 'react';

const OrderSuccess = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-4 sm:px-6 lg:px-8">
      <div className="bg-green-500 w-20 h-20 sm:w-24 sm:h-24 lg:w-32 lg:h-32 rounded-full flex items-center justify-center mb-6 animate-bounce">
        <svg
          className="w-10 h-10 sm:w-12 sm:h-12 lg:w-16 lg:h-16 text-white"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M5 13l4 4L19 7"
          />
        </svg>
      </div>
      <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-2 animate-pulse text-center">
        Order Placed Successfully!
      </h1>
      <p className="text-gray-600 text-center max-w-xs sm:max-w-sm lg:max-w-md animate-fadeIn">
        Thank you for your purchase. Your order is being processed and you will receive confirmation shortly.
      </p>
      <button className="mt-6 bg-indigo-600 text-white px-6 py-2 sm:px-8 sm:py-3 rounded hover:bg-indigo-700 transition text-sm sm:text-base lg:text-lg">
        Go to Home
      </button>
    </div>
  );
};

export default OrderSuccess;