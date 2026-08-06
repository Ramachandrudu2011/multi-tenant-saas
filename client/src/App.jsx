import { Routes, Route } from "react-router-dom";

import Home from "./pages/Landing/Home";
import Login from "./pages/Auth/Login";
import Dashboard from "./pages/Admin/Dashboard";
import NotFound from "./pages/NotFound";
import Register from "./pages/Auth/Register";
import Tenants from "./pages/Admin/Tenants";
import Products from "./pages/Admin/Products";
import Orders from "./pages/Admin/Orders";


function App() {
  return (
    <Routes>
      
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="*" element={<NotFound />} />
      <Route path="/tenants" element={<Tenants />} />
      <Route path="/products" element={<Products />} />
      <Route path="/orders" element={<Orders />} />
    </Routes>
  );
}

export default App;