import React, { useContext, useState } from 'react'
import { UserContext } from '../Context/UserContext'

const VerifyPage = () => {
    const {verifytoken} = useContext(UserContext)
    const [token, setoken] = useState('')

    const verify = () => {
        verifytoken(token)
    }
    return (
        <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-4">
            <div className="bg-black border border-yellow-500/20 shadow-2xl rounded-2xl p-8 w-full max-w-md">
                <h2 className="text-2xl font-bold text-yellow-400 text-center mb-6 tracking-widest">
                    VERIFY
                </h2>
                <input
                    value={token}
                    onChange={(e) => setoken(e.target.value)}
                    type="text"
                    placeholder="Enter Your Token"
                    className="w-full bg-[#111111] border border-yellow-500/30 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-yellow-400 text-center tracking-widest text-lg"
                />
                <button
                    onClick={verify}
                    className="w-full mt-6 bg-yellow-500 text-black py-3 rounded-xl font-semibold hover:bg-yellow-400 transition-all duration-300"
                >
                    Verify
                </button>

            </div>
        </div>

    );
}

export default VerifyPage
