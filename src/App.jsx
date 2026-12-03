import './App.css';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import 'bootstrap-icons/font/bootstrap-icons.css';
import { Route, Routes } from 'react-router-dom';

// Public Pages
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Products from './pages/Products.jsx';
import Auth from './pages/Auth.jsx';

// Protected Pages
import Cart from './pages/Cart.jsx';
import Buyer from './pages/Buyer.jsx';
import Admin from './pages/Admin.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Seller from './pages/Seller.jsx';
import DashboardProducts from './pages/DashboardProducts.jsx';
import DashboardUsers from './pages/DashboardUsers.jsx';
import DashboardSales from './pages/DashboardSales.jsx';
import Orders from './pages/Orders.jsx';
import Order from './pages/Order.jsx';
import Sales from './pages/Sales.jsx';
import AddProduct from './pages/addProduct.jsx';
import Payment from './pages/Payment.jsx';
import EditUser from './pages/EditUser.jsx';
import EditProduct from './pages/EditProduct.jsx';
import Sale from './pages/Sale.jsx';
import Search from './pages/Search.jsx';

// Protected Route Wrapper
import ProtectedRoute from './components/ProtectedRoute.jsx';
import DashboardSale from './pages/DashboardSale.jsx';


function App() {
  return (
    <>
      <Routes>
        {/* ================= PUBLIC ROUTES ================= */}
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/products' element={<Products />} />
        <Route path='/auth' element={<Auth />} />
        <Route path='/search' element={<Search />} />
        <Route
          path='/unauthorized'
          element={
            <div className="container mt-5 text-center">
              <h2>403 - Unauthorized Access</h2>
              <p>You do not have permission to view this page.</p>
            </div>
          }
        />

        {/* ================= BUYER ONLY ROUTES ================= */}
        <Route
          path='/cart'
          element={
            <ProtectedRoute allowedRoles={['buyer']}>
              <Cart />
            </ProtectedRoute>
          }
        />
        <Route
          path='/buyer/:name'
          element={
            <ProtectedRoute allowedRoles={['buyer']}>
              <Buyer />
            </ProtectedRoute>
          }
        />
        <Route
          path='/payment'
          element={
            <ProtectedRoute allowedRoles={['buyer']}>
              <Payment />
            </ProtectedRoute>
          }
        />
        <Route
          path='/orders'
          element={
            <ProtectedRoute allowedRoles={['buyer', 'admin']}>
              <Orders />
            </ProtectedRoute>
          }
        />
        <Route
          path='/order/:id'
          element={
            <ProtectedRoute allowedRoles={['buyer', 'admin']}>
              <Order />
            </ProtectedRoute>
          }
        />

        {/* ================= SELLER ONLY ROUTES ================= */}
        <Route
          path='/seller/:name'
          element={
            <ProtectedRoute allowedRoles={['seller']}>
              <Seller />
            </ProtectedRoute>
          }
        />
        <Route
          path='/seller/add-product'
          element={
            <ProtectedRoute allowedRoles={['seller']}>
              <AddProduct />
            </ProtectedRoute>
          }
        />
        <Route
          path='/product/edit/:productId'
          element={
            <ProtectedRoute allowedRoles={['seller' , 'admin']}>
              <EditProduct />
            </ProtectedRoute>
          }
        />
        <Route
          path='/seller/sales'
          element={
            <ProtectedRoute allowedRoles={['seller']}>
              <Sales />
            </ProtectedRoute>
          }
        />
        <Route
          path='/seller/sale/:id'
          element={
            <ProtectedRoute allowedRoles={['seller']}>
              <Sale />
            </ProtectedRoute>
          }
        />

        {/* ================= ADMIN DASHBOARD ROUTES (Admin Only) ================= */}
        <Route
          path='/admin/:name'
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <Admin />
            </ProtectedRoute>
          }
        />
        <Route
          path='/dashboard'
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path='/dashboard-users'
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <DashboardUsers />
            </ProtectedRoute>
          }
        />
        <Route
          path='/dashboard-products'
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <DashboardProducts />
            </ProtectedRoute>
          }
        />
        <Route
          path='/dashboard-sales'
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <DashboardSales />
            </ProtectedRoute>
          }
        />
        <Route
          path='/dashboard-sale/:id'
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <DashboardSale />
            </ProtectedRoute>
          }
        />
        <Route
          path='/user/edit/:id'
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <EditUser />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}

export default App;