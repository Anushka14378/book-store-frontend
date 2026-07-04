import React, { useContext, useState } from "react";
import { IoMailOutline } from "react-icons/io5";
import { RiLockPasswordLine } from "react-icons/ri";
import { AppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const AdminLogin = () => {
  const { setIsAdmin, navigate } = useContext(AppContext);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Demo Login
    setIsAdmin(true);

    toast.success("Login Successfully");

    navigate("/admin");

    console.log(formData);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-primary">
      <form
        onSubmit={handleSubmit}
        className="w-[90%] sm:w-[380px] bg-white rounded-2xl shadow-xl px-8 py-10"
      >
        <h1 className="text-3xl font-semibold text-center text-gray-900">
          Admin Login
        </h1>

        <p className="text-sm text-gray-500 text-center mt-2 mb-6">
          Please login to continue
        </p>

        {/* Email */}
        <div className="flex items-center border rounded-full h-12 px-4 gap-2 mb-4">
          <IoMailOutline className="w-5 h-5 text-gray-500" />

          <input
            type="email"
            name="email"
            placeholder="Email"
            className="w-full outline-none"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        {/* Password */}
        <div className="flex items-center border rounded-full h-12 px-4 gap-2">
          <RiLockPasswordLine className="w-5 h-5 text-gray-500" />

          <input
            type="password"
            name="password"
            placeholder="Password"
            className="w-full outline-none"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        {/* Forgot Password */}
        <div className="text-left mt-3">
          <button
            type="button"
            className="text-sm text-indigo-600 hover:underline"
          >
            Forgot Password?
          </button>
        </div>

        {/* Login Button */}
        <button
          type="submit"
          className="mt-6 w-full h-11 rounded-full bg-primary text-white hover:opacity-90 transition"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default AdminLogin;