import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import DeleteModal from "../Modal/DeleteModal";
import EditModal from "../Modal/EditModal";
import OrderSuccessModal from "../Modal/OrderSuccessModal";
import CancelOrderModal from "../Modal/CancelOrderModal";
import { UserContext } from "./UserContext";
import { API_URL } from "../config/Api";
export const AdminUserProductsContext = createContext();

export const AdminUserProductsProvider = ({ children }) => {

    const { LogIn } = useContext(UserContext)
    const navigate = useNavigate();

    // ================= STATE =================
    const [products, setProducts] = useState([]);
    const [show, setShow] = useState([]);

    //  Dasboard Order,User And Product Count state
    const [orderCount, setOrderCount] = useState(0)
    const [productCount, setProductCount] = useState(0)
    const [usercount, setusercount] = useState(0)


    // orders State
    const [orders, setOrders] = useState([]);
    const [userOrders, setUserOrders] = useState([]);

    // Order Confrom Modal State
    const [orderSuccessModal, setOrderSuccessModal] = useState(false);

    //  Order Cancel Modal State
    const [cancelOrderModal, setCancelOrderModal] = useState(false);
    const [cancelOrderId, setCancelOrderId] = useState(null);

    //  Delete Modal State
    const [delModal, setDelModal] = useState(false);
    const [delId, setDelId] = useState(null);

    //  Update Modal State
    const [updateModal, setUpdateModal] = useState(false);
    const [updateItem, setUpdateItem] = useState(null);

    //  Wishlist State
    const [whislistitem, setwhislist] = useState([])
    const [whislistitemshow, setwhislistitemshow] = useState([])

    //  Cart State
    const [cartitem, setcartitem] = useState([])
    const [countCartitem, setCountCartItem] = useState(0)


    //pagination State
    const [page, setpage] = useState(1)

    // Loading State
    const [loading, setloading] = useState(false)
    const [cartLoading, setCartLoading] = useState(false)
    const [cartRemoveLoading, setCartRemoveLoading] = useState(false)
    const [whislistLoading, setWhislistLoading] = useState(false)

    const [searchProduct, setSearchProduct] = useState([])
    const [searchLoading, setSearchLoading] = useState(false)


    // ================= PRODUCT ADD (ADMIN) =================
    const productAdd = async (data) => {
        setloading(true)
        try {
            const token = localStorage.getItem("accessToken");

            const res = await axios.post(
                `${API_URL}/Product/Create`,
                data,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            toast.success(res.data.message);
            navigate("/adminproductpage");
            adminGetAllProducts()

        } catch (error) {
            console.log(error);
            toast.error(error.response.data.message);
        } finally {
            setloading(false)
        }
    };
    // ================= ALL PRODUCTS (ADMIN) =================
    const adminGetAllProducts = async () => {
        setloading(true)
        try {
            const role = localStorage.getItem("role");

            if (role === "admin") {
                const token = localStorage.getItem("accessToken");

                const res = await axios.get(
                    `${API_URL}/Product/AdminProducts`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                setProducts(res.data.data);
            }

        } catch (error) {
            console.log(error);
        } finally {
            setloading(false)
        }
    };

    // ================= DELETE PRODUCTS (ADMIN) =================
    const deleteModal = (id) => {
        setDelModal(true);
        setDelId(id);
    };

    const cancelDelete = () => {
        setDelModal(false);
        setDelId(null);
    };

    const confirmDelete = async () => {
        try {
            const token = localStorage.getItem("accessToken");

            const res = await axios.delete(
                `${API_URL}/Product/DeleteProduct/${delId}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            toast.success(res.data.message);
            adminGetAllProducts()

            setDelModal(false);
            setDelId(null);

        } catch (error) {
            console.log(error);
        }
    };

    // ================= UPDATE PRODUCTS (ADMIN) =================
    const openUpdateModal = (item) => {
        setUpdateModal(true);
        setUpdateItem(item);
    };

    const cancelUpdate = () => {
        setUpdateModal(false);
        setUpdateItem(null);
    };

    const confirmUpdate = async (data) => {
        setloading(true)
        try {
            const token = localStorage.getItem("accessToken");

            const res = await axios.put(
                `${API_URL}/Product/updateProduct/${updateItem._id}`,
                data,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            toast.success(res.data.message);
            await adminGetAllProducts()

            setUpdateModal(false);
            setUpdateItem(null);

        } catch (error) {
            toast.error(error.response?.data?.message || "Product update failed")
            console.log(error);
        } finally {
            setloading(false)
        }
    };

    // ================= ADMIN ALL ORDERS =================
    const adminGetAllOrders = async () => {
        try {
            const role = localStorage.getItem("role");

            if (role === "admin") {
                const token = localStorage.getItem("accessToken");

                const res = await axios.get(
                    `${API_URL}/Product/getalladminorder`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                setOrders(res.data.data);
            }

        } catch (error) {
            console.log(error);
        }
    };


    // ================= ADMIN DASHBOARD =================
    const getOrderCount = async () => {
        try {
            const token = localStorage.getItem("accessToken")

            const res = await axios.get(
                `${API_URL}/Product/adminordercount`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            )

            setOrderCount(res.data.data)

        } catch (error) {
            console.log(error)
        }
    }

    const getProductCount = async () => {
        try {
            const token = localStorage.getItem("accessToken")

            const res = await axios.get(
                `${API_URL}/Product/totalproduct`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            )

            setProductCount(res.data.data)

        } catch (error) {
            console.log(error)
        }
    }

    // ================= USER =================
    const userProductShow = async () => {
        setloading(true)
        try {
            const role = localStorage.getItem("role");

            if (role === "user") {
                const token = localStorage.getItem("accessToken");

                const res = await axios.get(
                    `${API_URL}/Product/AllProducts?page=${page}&limit=20`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );
                const data = res.data.data

                setShow((prev) => [...prev, ...data.filter(item => !prev.some(p => p._id === item._id))
                ]);
            }

        } catch (error) {
            console.log(error);
        } finally {
            setloading(false)
        }
    };
    const getusercount = async () => {
        try {
            const token = localStorage.getItem("accessToken")

            const res = await axios.get(
                `${API_URL}/User/totalusercount`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            )

            setusercount(res.data.data)
            console.log((res.data));


        } catch (error) {
            console.log(error)
        }
    }

    const orderProduct = async (id, data) => {
        try {
            const token = localStorage.getItem("accessToken");

            const res = await axios.post(
                `${API_URL}/Product/order/${id}`,
                data,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            toast.success(res.data.message);

            if (res.data.message === "Your Order Has Been Placed") {
                setOrderSuccessModal(true);
            }

        } catch (error) {
            console.log(error);

            if (error.response && error.response.data && error.response.data.message) {
                toast.error(error.response.data.message)
            } else {
                toast.error("Something Went Wrong")
            }

        }
    };

    const cancelorderanimation = () => {
        setOrderSuccessModal(false)
    }
    const userGetAllOrders = async () => {
        try {
            const token = localStorage.getItem("accessToken");

            const res = await axios.get(
                `${API_URL}/Product/getalluserorder`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setUserOrders(res.data.data);

        } catch (error) {
            console.log(error);
        }
    };

    const cancelorder = (id) => {
        setCancelOrderModal(true);
        setCancelOrderId(id);
    };

    const cancelordermodalscreen = () => {
        setCancelOrderModal(false);
        setCancelOrderId(null);
    };

    const confromcancelorder = async () => {
        setloading(true)
        try {
            const token = localStorage.getItem("accessToken");

            const res = await axios.delete(
                `${API_URL}/Product/cancelorder/${cancelOrderId}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            toast.success(res.data.message);
            await userGetAllOrders()
            setCancelOrderModal(false);

        } catch (error) {
            console.log(error);
        } finally {
            setloading(false)
        }
    };

    // ================= WISHLIST =================
    const whislistProduct = async (id) => {
        setWhislistLoading(true)
        try {
            const token = localStorage.getItem('accessToken')

            const res = await axios.post(`${API_URL}/Product/whislist/${id}`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            })

            toast.success(res.data.message)
            getWishlist()
        } catch (error) {
            console.log(error);
        } finally {
            setWhislistLoading(false)
        }
    }

    const getWishlist = async () => {
        try {
            const token = localStorage.getItem('accessToken')

            const res = await axios.get(`${API_URL}/Product/allwhislistitem`, {
                headers: { Authorization: `Bearer ${token}` }
            })

            setwhislist(res.data.data)
            setwhislistitemshow(res.data.data)

        } catch (error) {
            console.log(error);
        }
    }

    const removewhislitsitem = async (id) => {
        setloading(true)
        try {
            const token = localStorage.getItem('accessToken')

            const res = await axios.delete(`${API_URL}/Product/removewhislist/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            })

            toast.success(res.data.message)
            await getWishlist()

        } catch (error) {
            console.log(error);
        } finally {
            setloading(false)
        }
    }

    // ================= CART =================
    const CartProduct = async (id) => {
        setCartLoading(true)
        try {
            const token = localStorage.getItem('accessToken')

            const res = await axios.post(`${API_URL}/Product/cart/${id}`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            })

            toast.success(res.data.message)
            await getCartItemCount()
            await getallCartitem()

        } catch (error) {
            console.log(error);
            toast.error(error.response.data.message);
        } finally {
            setCartLoading(false)
        }

    }

    const getallCartitem = async () => {
        try {
            const token = localStorage.getItem('accessToken')

            const res = await axios.get(`${API_URL}/Product/getallcartitem`, {
                headers: { Authorization: `Bearer ${token}` }
            })

            setcartitem(res.data.data)

        } catch (error) {
            console.log(error);
        }
    }

    const RemoveCartItem = async (id) => {
        setCartRemoveLoading(true)
        try {
            const token = localStorage.getItem('accessToken')

            const res = await axios.delete(`${API_URL}/Product/removecartitem/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            })

            toast.success(res.data.message)
            getallCartitem()

        } catch (error) {
            console.log(error);
        } finally {
            setCartRemoveLoading(false)

        }
    }

    const getCartItemCount = async () => {
        try {
            const token = localStorage.getItem("accessToken")

            const res = await axios.get(
                `${API_URL}/Product/totalcartitem`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            )

            setCountCartItem(res.data.data)
            console.log((res.data));


        } catch (error) {
            console.log(error)
        }
    }


    const UpdateOrderStatus = async (orderid, selectedStatus) => {
        try {
            const token = localStorage.getItem("accessToken");
            status = selectedStatus
            const res = await axios.put(
                `${API_URL}/Product/updatestatus/${orderid}`, { status: selectedStatus },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            toast.success(res.data.message);

            await adminGetAllOrders();

        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || "Status Update Failed");
        }
    };











    const SearchProductsShow = async (value) => {
        setSearchLoading(true)
        try {
            const token = localStorage.getItem("accessToken")
            const res = await axios.get(`${API_URL}/Product/SearchProduct?keyword=${value}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            setSearchProduct(res.data.data)
        } catch (error) {
            console.log(error);
            setSearchProduct([])
        } finally {
            setSearchLoading(false)
        }
    }






    const infinityScroll = async () => {
        try {
            if (window.innerHeight + document.documentElement.scrollTop + 1 >=
                document.documentElement.scrollHeight) {
                setpage((prev) => prev + 1)
            }
        } catch (error) {
            console.log(error);
        }
    }

    // ================= USE EFFECT =================
    useEffect(() => {
        const role = localStorage.getItem("role")
        const token = localStorage.getItem("accessToken")

        if (!token && !LogIn) return

        if (role === 'admin') {
            adminGetAllProducts();
            adminGetAllOrders();
            getOrderCount();
            getProductCount()
            getusercount()

        }

        if (role === "user") {
            userProductShow()
            userGetAllOrders();
            getWishlist();
            getallCartitem()
            getCartItemCount()
        }

    }, [LogIn, page]);

    //pagination useEffect

    useEffect(() => {
        const role = localStorage.getItem("role");
        if (role !== "user" || window.location.pathname !== "/main") return;

        const handleScroll = infinityScroll;

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);

    }, [LogIn]);

    return (
        <AdminUserProductsContext.Provider
            value={{
                productAdd, adminGetAllProducts, userProductShow, products, show,
                orderProduct, adminGetAllOrders, userGetAllOrders,
                orders, userOrders, deleteModal, confirmDelete,
                openUpdateModal, confirmUpdate, cancelorder,
                orderCount, productCount, usercount,
                whislistProduct, whislistitem, whislistitemshow,
                removewhislitsitem, CartProduct, cartitem, RemoveCartItem, countCartitem,
                loading, cartLoading, whislistLoading, cartRemoveLoading, SearchProductsShow, UpdateOrderStatus, searchProduct, searchLoading
            }}
        >
            {children}

            {delModal && (
                <DeleteModal cancelDel={cancelDelete} confrimDelete={confirmDelete} />
            )}

            {updateModal && (
                <EditModal
                    cancelUpdate={cancelUpdate}
                    currenttitle={updateItem.title}
                    currentDescription={updateItem.description}
                    currentPrice={updateItem.price}
                    currentBrand={updateItem.brand}
                />
            )}

            {orderSuccessModal && (
                <OrderSuccessModal cancelorderanimation={cancelorderanimation} />
            )}

            {cancelOrderModal && (
                <CancelOrderModal
                    cancelordermodalscreen={cancelordermodalscreen}
                    confromcancelorder={confromcancelorder}
                />
            )}
        </AdminUserProductsContext.Provider>
    );
};