import { Link } from "react-router-dom";
import { useContext } from "react";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";

const BookCard = ({ book }) => {
  const { addToCart } = useContext(AppContext);

  return (
    <div className="p-4">
      <Link to={`/book/${book._id}`}>
        <img
          src={book.image}
          alt={book.title}
          className="w-[255px] h-[350px] object-cover transition-all duration-300 hover:scale-105"
        />
      </Link>

      <div className="mt-3">
        {/* Rating */}
        <div className="flex items-center gap-30">
          <div className="flex items-center gap-2">
            <img
              src={assets.star_icon}
              alt="star"
              className="w-4 h-4"
            />
            <p>{book.rating}</p>
          </div>

          <div className="flex items-center gap-1">
            <p>{book.reviews}</p>
            <p>Reviews</p>
          </div>
        </div>

        {/* Author */}
        <p className="text-gray-500 mt-2">
          Author: {book.author}
        </p>

        {/* Title */}
        <h3 className="text-lg font-semibold">
          {book.title}
        </h3>

        {/* Price */}
        <div className="flex items-center gap-4 mt-2">
          <p className="text-gray-400 line-through">
            ${book.price}
          </p>

          <p className="text-gray-800">
            ${book.offerPrice}
          </p>
        </div>

        <button
          onClick={() => addToCart(book)}
          className="bg-primary text-white rounded-full px-10 py-2 cursor-pointer mt-4"
        >
          Add To Cart
        </button>
      </div>
    </div>
  );
};

export default BookCard;