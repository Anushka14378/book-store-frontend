import { useContext, useState } from "react";
import { AppContext } from "../../context/AppContext";
import { assets, categories } from "../../assets/assets";
import toast from "react-hot-toast";

const AddProduct = () => {
  const { navigate } = useContext(AppContext);

  const [file, setFile] = useState(null);

  const [bookData, setBookData] = useState({
    title: "",
    author: "",
    description: "",
    category: "",
    price: "",
    offerPrice: "",
    rating: "",
    reviews: "",
    image: null,
  });

  const handleChange = (e) => {
    setBookData({
      ...bookData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log({
      ...bookData,
      image: file,
    });

    toast.success("Product Added Successfully");
    navigate("/admin");
  };

  return (
    <div className="py-10 bg-white">
      <form
        onSubmit={handleSubmit}
        className="md:p-10 p-4 max-w-lg space-y-5"
      >
        {/* Image */}
        <div>
          <p className="text-base font-medium mb-2">Book Image</p>

          <label htmlFor="image" className="cursor-pointer">
            <input
              id="image"
              type="file"
              accept="image/*"
              hidden
              onChange={(e) => {
                const selectedFile = e.target.files[0];
                setFile(selectedFile);
                setBookData({
                  ...bookData,
                  image: selectedFile,
                });
              }}
            />

            <img
              src={
                file
                  ? URL.createObjectURL(file)
                  : assets.upload_area
              }
              alt="Upload"
              className="w-28 h-28 border rounded object-cover"
            />
          </label>
        </div>

        {/* Book Name */}
        <div>
          <label className="block mb-1 font-medium">Book Name</label>

          <input
            type="text"
            name="title"
            value={bookData.title}
            onChange={handleChange}
            placeholder="Book Name"
            className="w-full border rounded px-3 py-2 outline-none"
            required
          />
        </div>

        {/* Author */}
        <div>
          <label className="block mb-1 font-medium">Author</label>

          <input
            type="text"
            name="author"
            value={bookData.author}
            onChange={handleChange}
            placeholder="Author Name"
            className="w-full border rounded px-3 py-2 outline-none"
            required
          />
        </div>

        {/* Description */}
        <div>
          <label className="block mb-1 font-medium">Description</label>

          <textarea
            rows="4"
            name="description"
            value={bookData.description}
            onChange={handleChange}
            placeholder="Book Description"
            className="w-full border rounded px-3 py-2 outline-none resize-none"
            required
          />
        </div>

        {/* Category */}
        <div>
          <label className="block mb-1 font-medium">Category</label>

          <select
            name="category"
            value={bookData.category}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2 outline-none"
            required
          >
            <option value="">Select Category</option>

            {categories.map((item, index) => (
              <option key={index} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>
        </div>

        {/* Price */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block mb-1 font-medium">Price</label>

            <input
              type="number"
              name="price"
              value={bookData.price}
              onChange={handleChange}
              placeholder="0"
              className="w-full border rounded px-3 py-2 outline-none"
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Offer Price</label>

            <input
              type="number"
              name="offerPrice"
              value={bookData.offerPrice}
              onChange={handleChange}
              placeholder="0"
              className="w-full border rounded px-3 py-2 outline-none"
              required
            />
          </div>
        </div>

        {/* Rating & Reviews */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block mb-1 font-medium">Rating</label>

            <input
              type="number"
              name="rating"
              value={bookData.rating}
              onChange={handleChange}
              placeholder="4.5"
              className="w-full border rounded px-3 py-2 outline-none"
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Reviews</label>

            <input
              type="text"
              name="reviews"
              value={bookData.reviews}
              onChange={handleChange}
              placeholder="100"
              className="w-full border rounded px-3 py-2 outline-none"
              required
            />
          </div>
        </div>

        <button
          type="submit"
          className="px-8 py-2.5 bg-primary text-white rounded font-medium"
        >
          ADD PRODUCT
        </button>
      </form>
    </div>
  );
};

export default AddProduct;