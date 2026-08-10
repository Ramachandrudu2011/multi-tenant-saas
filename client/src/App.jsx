import { Routes, Route } from "react-router-dom";

import Home from "./pages/Landing/Home";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import NotFound from "./pages/NotFound";

// Admin Pages
import Dashboard from "./pages/Admin/Dashboard";
import Tenants from "./pages/Admin/Tenants";
import Products from "./pages/Admin/Products";
import Orders from "./pages/Admin/Orders";
import Users from "./pages/Admin/Users";
import Subscription from "./pages/Admin/Subscription";

// Tenant Pages
import TenantDashboard from "./pages/tenant/TenantDashboard";
import TenantProducts from "./pages/Tenant/TenantProducts";
import TenantOrders from "./pages/Tenant/TenantOrders";
import TenantUsers from "./pages/Tenant/TenantUsers";

// customer
import CustomerStore from "./pages/Customer/CustomerStore";
import Cart from "./pages/Customer/Cart";
import Checkout from "./pages/Customer/Checkout";
import MyOrders from "./pages/Customer/MyOrders";
function App() {
  return (
    <Routes>

      {/* Public */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Admin */}
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/tenants" element={<Tenants />} />
      <Route path="/users" element={<Users />} />
      <Route path="/products" element={<Products />} />
      <Route path="/orders" element={<Orders />} />
      <Route path="/subscription" element={<Subscription />} />

      {/* Tenant */}
      <Route
        path="/tenant-dashboard"
        element={<TenantDashboard />}
      />

      <Route
        path="/tenant-products"
        element={<TenantProducts />}
      />
      <Route
        path="/tenant-orders"
        element={<TenantOrders />}
      />
      <Route
        path="/tenant-users"
        element={<TenantUsers />}
      />
 {/* customer */}
    <Route path="/store" element={<CustomerStore />} />
    <Route path="/cart" element={<Cart />} />
    <Route path="/checkout" element={<Checkout />} />
    <Route path="/my-orders" element={<MyOrders />} />


      {/* 404 */}
      <Route path="*" element={<NotFound />} />

    </Routes>
  );
}

export default App;