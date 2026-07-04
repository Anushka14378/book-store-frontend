import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { BsCart2 } from "react-icons/bs";
import { AppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import toast from "react-hot-toast";

const Navbar = () => {
  const { navigate, user, setUser, cartCount } = useContext(AppContext);

  const [open, setOpen] = useState(false);

  const logout = () => {
    setUser(null);
    toast.success("Logged out successfully");
    navigate("/");
  };

  return (
    <nav className="flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 border-b border-gray-300 bg-white relative">

      {/* Logo */}
      <Link to="/">
        <img src={assets.logo} alt="Logo" className="w-32 cursor-pointer" />
      </Link>

      {/* Desktop Menu */}
      <div className="hidden sm:flex items-center gap-8">
        <Link to="/">Home</Link>

        <Link to="/books">Books</Link>

        {/* Cart */}
        <div
          onClick={() => {
            navigate("/cart");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="relative cursor-pointer"
        >
          <BsCart2 className="w-6 h-6" />

          <span className="absolute -top-2 -right-3 bg-primary text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
            {cartCount}
          </span>
        </div>

        {user ? (
          <div className="flex items-center gap-4">
            <button
              onClick={() => {
                navigate("/my-orders");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="px-6 py-2 bg-primary text-white rounded-full cursor-pointer"
            >
              My Orders
            </button>

            <button
              onClick={logout}
              className="cursor-pointer hover:text-red-500"
            >
              Logout
            </button>
          </div>
        ) : (
          <button
            onClick={() => navigate("/login")}
            className="px-8 py-2 bg-primary text-white rounded-full cursor-pointer"
          >
            Login
          </button>
        )}
      </div>

      {/* Mobile Menu Button */}
      <button
        className="sm:hidden"
        onClick={() => setOpen(!open)}
      >
        <svg
          width="21"
          height="15"
          viewBox="0 0 21 15"
          fill="none"
        >
          <rect width="21" height="1.5" rx=".75" fill="#426287" />
          <rect x="8" y="6" width="13" height="1.5" rx=".75" fill="#426287" />
          <rect x="6" y="13" width="15" height="1.5" rx=".75" fill="#426287" />
        </svg>
      </button>

      {/* Mobile Menu */}
      {open && (
        <div className="absolute top-16 left-0 w-full bg-white shadow-md flex flex-col gap-4 p-5 sm:hidden">

          <Link to="/" onClick={() => setOpen(false)}>
            Home
          </Link>

          <Link to="/books" onClick={() => setOpen(false)}>
            Books
          </Link>

          <button
            onClick={() => {
              navigate("/cart");
              setOpen(false);
            }}
            className="text-left"
          >
            Cart ({cartCount})
          </button>

          {user ? (
            <>
              <button
                onClick={() => {
                  navigate("/my-orders");
                  setOpen(false);
                }}
              >
                My Orders
              </button>

              <button onClick={logout}>
                Logout
              </button>
            </>
          ) : (
            <button
              onClick={() => {
                navigate("/login");
                setOpen(false);
              }}
              className="bg-primary text-white px-6 py-2 rounded-full"
            >
              Login
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;