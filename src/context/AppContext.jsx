import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export const AppContext = createContext();

const AppContextProvider = ({ children }) => {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [booksData, setBooksData] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [cart, setCart] = useState([]);

  // ✅ FIXED: FETCH BOOKS FROM BACKEND
  const fetchBooks = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/book/all");

      if (!res.ok) {
        throw new Error("Failed to fetch books");
      }

      const data = await res.json();
      setBooksData(data);

    } catch (error) {
      console.log(error);
      toast.error("Failed to fetch books");
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // Add to Cart
  const addToCart = (book) => {
    const existingBook = cart.find((item) => item._id === book._id);

    if (existingBook) {
      const updatedCart = cart.map((item) =>
        item._id === book._id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      setCart(updatedCart);
    } else {
      setCart([...cart, { ...book, quantity: 1 }]);
    }

    toast.success("Added to Cart");
  };

  // Remove from Cart
  const removeFromCart = (bookId) => {
    const updatedCart = cart
      .map((item) =>
        item._id === bookId
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0);

    setCart(updatedCart);
    toast.success("Removed from Cart");
  };

  // Update Quantity
  const updateCart = (bookId, newQty) => {
    const updatedCart = cart.map((item) =>
      item._id === bookId
        ? { ...item, quantity: newQty }
        : item
    );

    setCart(updatedCart);
    toast.success("Quantity Updated");
  };

  // Cart Count
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Total Price
  const totalCartPrice = cart.reduce(
    (total, item) => total + item.quantity * item.offerPrice,
    0
  );

  const value = {
    navigate,
    user,
    setUser,
    isAdmin,
    setIsAdmin,

    booksData,
    setBooksData,

    searchQuery,
    setSearchQuery,

    selectedCategory,
    setSelectedCategory,

    cart,
    setCart,

    addToCart,
    removeFromCart,
    updateCart,

    cartCount,
    totalCartPrice,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;