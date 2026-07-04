import { Link, NavLink, Outlet } from "react-router-dom";
import { assets } from "../../assets/assets";
import { useContext } from "react";
import { AppContext } from "../../context/AppContext";

const AdminLayout = () => {
  const { setIsAdmin, navigate } = useContext(AppContext);

  const sidebarLinks = [
    {
      name: "All Books",
      path: "/admin",
      icon: assets.list_icon,
    },
    {
      name: "Add Book",
      path: "/admin/add-product",
      icon: assets.add_icon,
    },
    {
      name: "Orders",
      path: "/admin/orders",
      icon: assets.order_icon,
    },
  ];

  const logout = async () => {
    setIsAdmin(false);
    navigate("/");
  };

  return (
    <>
      {/* Navbar */}
      <div className="flex items-center justify-between px-4 md:px-8 py-3 border-b border-gray-300 bg-white">
        <Link href="/">
             <img className="h-9" src={assets.logo} alt="" />
        </Link>

        <div className="flex items-center gap-5 text-gray-600">
          <p>Hi! Admin</p>

          <button
            onClick={logout}
            className="border rounded-full px-4 py-1 text-sm hover:bg-gray-100"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Sidebar + Outlet */}
      <div className="flex">
        <div className="md:w-64 w-16 min-h-screen border-r border-gray-300 pt-4 flex flex-col">

          {sidebarLinks.map((item, index) => (
            <NavLink
              key={index}
              to={item.path}
              end={item.path === "/admin"}
              className={({ isActive }) =>
                `flex items-center gap-3 py-3 px-4 transition-all ${
                  isActive
                    ? "border-r-4 md:border-r-[6px] border-indigo-500 bg-indigo-500/10 text-indigo-600"
                    : "text-gray-700 hover:bg-gray-100"
                }`
              }
            >
              <img
                src={item.icon}
                alt={item.name}
                className="w-6 h-6"
              />

              <p className="hidden md:block">{item.name}</p>
            </NavLink>
          ))}
        </div>

        <div className="flex-1 p-6">
          <Outlet />
        </div>
      </div>
    </>
  );
};

export default AdminLayout;