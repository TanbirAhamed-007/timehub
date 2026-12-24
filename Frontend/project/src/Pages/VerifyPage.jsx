import React, { useContext, useState, useEffect } from 'react'
import { UserContext } from '../Context/UserContext'
import { useLocation } from 'react-router-dom'
import toast from 'react-hot-toast'

const VerifyPage = () => {
    const { verifytoken, resendotp } = useContext(UserContext)

    const [otp, setOtp] = useState('')
    const [timer, setTimer] = useState(60)

    const location = useLocation()
    const userid = location.state?.userid

    useEffect(() => {
        if (timer <= 0) return

        const timeout = setTimeout(() => {
            setTimer(prev => prev - 1)
        }, 1000)

        return () => clearTimeout(timeout)
    }, [timer])

    const verify = () => {
        if (!userid) {
            return toast.error("Please signup again!")
        }

        if (!otp || otp.length !== 6) {
            return toast.error("Enter a valid 6 digit OTP!")
        }

        verifytoken(otp, userid)
    }

    const handleResend = async () => {
        if (!userid) {
            return toast.error("Please signup again!")
        }

        if (timer > 0) return

        setTimer(60)
        await resendotp(userid)
        setOtp('')
    }

    return (
        <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-4">
            <div className="relative bg-[#111111] border border-yellow-500/25 shadow-[0_0_40px_rgba(234,179,8,0.08)] rounded-3xl p-8 w-full max-w-md">

                <div className="flex justify-center mb-6">
                    <div className="w-16 h-16 rounded-full bg-yellow-500/10 border border-yellow-500/30 flex items-center justify-center">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="32"
                            height="32"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="text-yellow-400"
                        >
                            <rect x="2" y="4" width="20" height="16" rx="3" />
                            <path d="m3 6 9 7 9-7" />
                        </svg>
                    </div>
                </div>

                <h2 className="text-2xl font-bold text-yellow-400 text-center tracking-wide">
                    Verify Your Account
                </h2>

                <p className="text-gray-400 text-sm text-center mt-3 mb-8 leading-relaxed">
                    Enter the 6-digit OTP sent to your email address.
                    Your OTP is valid for 5 minutes.
                </p>

                <input
                    value={otp}
                    onChange={(e) =>
                        setOtp(e.target.value.replace(/\D/g, ''))
                    }
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    placeholder="Enter 6 digit OTP"
                    className="w-full bg-[#0a0a0a] border border-yellow-500/30 text-yellow-400 placeholder:text-gray-500 px-4 py-4 rounded-xl focus:outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-500/20 text-center tracking-widest text-xl transition-all"
                />

                <button
                    type="button"
                    onClick={verify}
                    className="w-full mt-6 bg-yellow-500 text-black py-3.5 rounded-xl font-bold hover:bg-yellow-400 active:scale-[0.98] transition-all duration-300"
                >
                    Verify OTP
                </button>

                <div className="flex items-center gap-3 my-6">
                    <div className="flex-1 h-px bg-yellow-500/20"></div>
                    <span className="text-gray-500 text-xs">OR</span>
                    <div className="flex-1 h-px bg-yellow-500/20"></div>
                </div>

                <p className="text-gray-400 text-sm text-center mb-3">
                    Didn't receive the OTP?
                </p>

                <button
                    type="button"
                    onClick={handleResend}
                    disabled={timer > 0}
                    className="w-full border border-yellow-500/40 text-yellow-400 py-3 rounded-xl font-semibold hover:bg-yellow-500/10 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {timer > 0
                        ? `Resend OTP (${timer}s)`
                        : 'Resend OTP'}
                </button>

            </div>
        </div>
    )
}

export default VerifyPage