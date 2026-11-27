import React from 'react'

const Loading = () => {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
            
            <div className="flex flex-col items-center gap-4 p-8 rounded-2xl bg-gray-900 shadow-2xl border border-gray-700">
                <div className="relative">
                    <div className="w-14 h-14 border-4 border-gray-700 border-t-yellow-400 rounded-full animate-spin"></div>
                    <div className="absolute inset-0 w-14 h-14 rounded-full blur-md bg-yellow-400 opacity-30"></div>
                </div>
                <h1 className="text-white text-xl font-semibold tracking-wide">
                    Processing...
                </h1>
                <div className="flex gap-1 mt-1">
                    <span className="w-2 h-2 bg-yellow-400 rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-yellow-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                    <span className="w-2 h-2 bg-yellow-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                </div>

            </div>
        </div>
    )
}

export default Loading