import React from 'react'
import { Route, Routes, } from 'react-router-dom'
import HomePage from './Pages/HomePage'
import LoginPage from './Pages/LoginPage'
import SignUpPage from './Pages/SignUpPage'
import MainPage from './Pages/MainPage'
import AdminProductPage from './Pages/AdminProductPage'
import AdminAllOrderPage from './Pages/AdminAllOrderPage'
import BuyNow from './Pages/BuyNow'
import UserOrderPage from './Pages/UserOrderPage'
import WhislistPage from './Pages/WhislistPage'
import ProductViewPage from './Pages/ProductViewPage'
import CartPage from './Pages/CartPage'
import AdminDashboardPage from './Pages/AdminDashBoard'
import AdminProductAddPage from './Pages/AdminProductAddPage'
import VerifyPage from './Pages/VerifyPage'
import AboutPage from './Pages/AboutPage'

const App = () => {
  return (
    <>
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/about' element={<AboutPage />} />
        <Route path='/login' element={<LoginPage />} />
        <Route path='/signup' element={<SignUpPage />} />
        <Route path='/verify' element={<VerifyPage />} />
        <Route path='/main' element={<MainPage />} />
        <Route path='/admindashboard' element={<AdminDashboardPage />} />
        <Route path='/adminproductadd' element={<AdminProductAddPage />} />
        <Route path='/adminproductpage' element={<AdminProductPage />} />
        <Route path='/adminorderpage' element={<AdminAllOrderPage />} />
        <Route path='/buynow/:id' element={<BuyNow />} />
        <Route path='/userOrder' element={<UserOrderPage />} />
        <Route path='/whislist' element={<WhislistPage />} />
        <Route path='/view/:id' element={<ProductViewPage />} />
        <Route path='/cart' element={<CartPage />} />
      </Routes>
    </>
  )
}

export default App
