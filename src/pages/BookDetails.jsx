import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import { useParams } from "react-router-dom";

const BookDetails = () => {
  const { booksData, navigate, addToCart } = useContext(AppContext);
  const { id } = useParams();

  const product = booksData?.find((item) => item._id === id);

  const [thumbnail, setThumbnail] = useState("");

  useEffect(() => {
    if (product) {
      setThumbnail(product.image);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <h2 className="text-2xl font-semibold">Loading...</h2>
      </div>
    );
  }

  return (
    <div className="max-w-6xl w-full px-6 mx-auto py-10">
      <button
        onClick={() => navigate(-1)}
        className="mb-6 text-primary cursor-pointer"
      >
        ← Back
      </button>

      <div className="flex flex-col md:flex-row gap-16">
        {/* Image */}
        <div className="border border-gray-300 rounded-lg overflow-hidden">
          <img
            src={thumbnail}
            alt={product.title}
            className="w-[350px] h-[500px] object-cover"
          />
        </div>

        {/* Details */}
        <div className="flex-1">
          <h1 className="text-3xl font-bold">{product.title}</h1>

          <div className="flex items-center gap-2 mt-3">
            <span className="text-yellow-500">⭐</span>
            <span>{product.rating}</span>
            <span className="text-gray-500">
              ({product.reviews} Reviews)
            </span>
          </div>

          <div className="mt-6">
            <p className="text-gray-400 line-through">
              ${product.price}
            </p>

            <p className="text-3xl font-bold text-primary">
              ${product.offerPrice}
            </p>

            <p className="text-gray-500 text-sm">
              Inclusive of all taxes
            </p>
          </div>

          <h2 className="font-semibold text-lg mt-8">
            About Product
          </h2>

          <p className="text-gray-600 mt-2">
            {product.description}
          </p>

          <div className="flex gap-4 mt-10">
            <button
              onClick={() => addToCart(product)}
              className="px-8 py-3 bg-gray-200 rounded-lg hover:bg-gray-300"
            >
              Add To Cart
            </button>

            <button
              onClick={() => {
                addToCart(product);
                navigate("/cart");
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                });
              }}
              className="px-8 py-3 bg-primary text-white rounded-lg hover:opacity-90"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;