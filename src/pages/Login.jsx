import React, { useState, useContext } from "react";
import { IoMailOutline } from "react-icons/io5";
import { RiLockPasswordLine } from "react-icons/ri";
import { Link } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const Login = () => {
  const { setUser, navigate } = useContext(AppContext);

  const [state, setState] = useState("login");

  const [formData, setFormData] = useState({
    name: "",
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

    console.log(formData);

    setUser(true);
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-primary">
      <form
        onSubmit={handleSubmit}
        className="w-[90%] sm:w-[380px] bg-white rounded-2xl shadow-xl px-8 py-10 text-center"
      >
        {/* TITLE */}
        <h1 className="text-3xl font-semibold text-gray-900">
          {state === "login" ? "Login" : "Sign Up"}
        </h1>

        <p className="text-sm text-gray-500 mt-2">
          {state === "login"
            ? "Please sign in to continue"
            : "Create your account to continue"}
        </p>

        {/* NAME (Signup only) */}
        {state === "signup" && (
          <div className="mt-6 flex items-center border rounded-full h-12 px-4 gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="gray"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="8" r="5" />
              <path d="M20 21a8 8 0 0 0-16 0" />
            </svg>

            <input
              type="text"
              name="name"
              placeholder="Name"
              className="w-full outline-none"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
        )}

        {/* EMAIL */}
        <div className="mt-4 flex items-center border rounded-full h-12 px-4 gap-2">
          <IoMailOutline className="w-6 h-6" />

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

        {/* PASSWORD */}
        <div className="mt-4 flex items-center border rounded-full h-12 px-4 gap-2">
          <RiLockPasswordLine className="w-6 h-6" />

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

        {/* FORGOT PASSWORD */}
        <div className="text-left mt-3">
          <button
            type="button"
            className="text-sm text-indigo-600 hover:underline"
          >
            Forgot Password?
          </button>
        </div>

        {/* SUBMIT */}
        <button
          type="submit"
          className="mt-5 w-full h-11 rounded-full bg-primary text-white hover:opacity-90 transition"
        >
          {state === "login" ? "Login" : "Sign Up"}
        </button>

        {/* TOGGLE */}
        <p className="text-sm text-gray-500 mt-4">
          {state === "login"
            ? "Don't have an account?"
            : "Already have an account?"}

          <span
            onClick={() =>
              setState((prev) => (prev === "login" ? "signup" : "login"))
            }
            className="text-indigo-600 cursor-pointer ml-1 hover:underline"
          >
            Click here
          </span>
        </p>
      </form>
    </div>
  );
};

export default Login;