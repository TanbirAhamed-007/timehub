import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from 'axios'
import toast from "react-hot-toast";
import { API_URL } from "../config/Api";

export const UserContext = createContext()

export const UserProvider = ({ children }) => {
    const [refresh, setrefresh] = useState(false)

    const [loginLoading, SetLoginLoading] = useState(false)
    const [logoutLoading, SetlogoutLoading] = useState(false)
    const [createLoading, SetCreateLoading] = useState(false)

    const navigate = useNavigate()

    const SignUp = async (data) => {
        SetCreateLoading(true)
        try {
            const response = await axios.post(
                `${API_URL}/User/Create`,
                data
            )
            toast.success(response.data.message)
            toast.success("Token Send In Email")
            navigate('/verify', {
                state: {
                    userid: response.data.userid
                }
            })
        } catch (error) {
            console.log(error);

            if (error.response && error.response.data && error.response.data.message) {
                toast.error(error.response.data.message)
            } else {
                toast.error("Something Went Wrong")
            }
        } finally {
            SetCreateLoading(false)
        }
    }

    const verifytoken = async (otp, userid) => {
        try {
            const response = await axios.post(
                `${API_URL}/User/verify/${userid}`, { otp }
            )
            toast.success(response.data.message)
            navigate('/login')
        } catch (error) {
            console.log(error);

            if (error.response && error.response.data && error.response.data.message) {
                toast.error(error.response.data.message)
            } else {
                toast.error("Something Went Wrong")
            }
        }
    }

    const resendotp = async (userid) => {
        try {
            const accessToken = localStorage.getItem('accessToken')
            const response = await axios.post(
                `${API_URL}/User/resendotp/${userid}`,
            )

            toast.success(response.data.message)
        } catch (error) {
            toast.error(error.response?.data?.message || "Something Went Wrong")
        }
    }

    const LogIn = async (data) => {
        setrefresh(false)
        SetLoginLoading(true)
        try {
            const response = await axios.post(`${API_URL}/User/login`, data)
            toast.success(response.data.message)
            const user = response.data.data.role
            const accessToken = response.data.accessToken
            localStorage.setItem('accessToken', accessToken)
            localStorage.setItem('role', user)
            if (response.data.data.role === "admin") {
                navigate('/admindashboard')
            } else {
                navigate('/main')
            }
            setrefresh(true)
        } catch (error) {
            console.log(error);

            if (error.response && error.response.data && error.response.data.message) {
                toast.error(error.response.data.message)
            } else {
                toast.error("Something Went Wrong")
            }
        } finally {
            SetLoginLoading(false)
        }
    }

    const LogOut = async () => {
        SetlogoutLoading(true)
        try {
            const accessToken = localStorage.getItem('accessToken')

            const response = await axios.delete(`${API_URL}/User/logout`, {
                headers: {
                    Authorization: `Bearer ${accessToken}`
                }
            })
            toast.success(response.data.message)
            console.log(response.data);
            localStorage.removeItem('accessToken')
            localStorage.removeItem('role')
            navigate('/login')
        } catch (error) {
            console.log(error);

            if (error.response && error.response.data && error.response.data.message) {
                toast.error(error.response.data.message)
            } else {
                toast.error("Something Went Wrong")
            }
        } finally {
            SetlogoutLoading(false)
        }
    }
    return (
        <UserContext.Provider value={{ SignUp, LogIn, LogOut, verifytoken, resendotp, loginLoading, logoutLoading, createLoading }} >
            {children}
        </UserContext.Provider>
    )
}

