import { Routes, Route, useLocation } from "react-router-dom";
import { useContext } from "react";
import { Toaster } from "react-hot-toast";

import { AppContext } from "./context/AppContext";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Books from "./pages/Books";
import BookDetails from "./pages/BookDetails";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Cart from "./pages/Cart";
import MyOrders from "./pages/MyOrders";
import AddAddress from "./pages/AddAddress";

// Admin Pages
import AdminLayout from "./pages/admin/AdminLayout";
import AdminLogin from "./pages/admin/AdminLogin";
import ProductList from "./pages/admin/ProductList";
import AddProduct from "./pages/admin/AddProduct";
import Orders from "./pages/admin/Orders";

const App = () => {
  const location = useLocation();
  const isAdminPath = location.pathname.includes("/admin");

  const { isAdmin } = useContext(AppContext);

  return (
    <>
      <Toaster position="top-right" />

      {!isAdminPath && <Navbar />}

      <div className="px-6 md:px-16 lg:px-24 xl:px-32">
        <Routes>
          {/* User Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/books" element={<Books />} />
          <Route path="/book/:id" element={<BookDetails />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/my-orders" element={<MyOrders />} />
          <Route path="/add-address" element={<AddAddress />} />

          {/* Admin Routes */}
          <Route
            path="/admin"
            element={isAdmin ? <AdminLayout /> : <AdminLogin />}
          >
            <Route index element={<ProductList />} />
            <Route path="add-product" element={<AddProduct />} />
            <Route path="orders" element={<Orders />} />
          </Route>
        </Routes>
      </div>

      {!isAdminPath && <Footer />}
    </>
  );
};

export default App;