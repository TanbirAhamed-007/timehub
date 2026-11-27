import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { UserProvider } from './Context/UserContext.jsx'
import { Toaster } from 'react-hot-toast'
import { AdminUserProductsProvider } from './Context/AdminUserProductContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <UserProvider>
        <AdminUserProductsProvider>
          <Toaster position="top-right" />
          <App />
        </AdminUserProductsProvider>
      </UserProvider>
    </BrowserRouter>
  </StrictMode >,
)
