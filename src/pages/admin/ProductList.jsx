import { useContext } from "react";
import { AppContext } from "../../context/AppContext";

const ProductList = () => {
  const { booksData } = useContext(AppContext);

  return (
    <div className="flex-1 py-10 flex flex-col">
      <div className="w-full md:p-10 p-4">
        <h2 className="pb-4 text-xl font-semibold text-gray-800">
          All Products
        </h2>

        <div className="overflow-x-auto bg-white border border-gray-300 rounded-lg shadow-sm">
          <table className="w-full">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="px-4 py-3 text-left">Product</th>
                <th className="px-4 py-3 text-left">Category</th>
                <th className="px-4 py-3 text-left">Selling Price</th>
                <th className="px-4 py-3 text-left">Stock</th>
              </tr>
            </thead>

            <tbody>
              {booksData && booksData.length > 0 ? (
                booksData.map((product, index) => (
                  <tr
                    key={product._id || index}
                    className="border-t hover:bg-gray-50"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-14 h-16 object-cover border rounded"
                        />
                        <span>{product.name}</span>
                      </div>
                    </td>

                    <td className="px-4 py-3">
                      {product.category}
                    </td>

                    <td className="px-4 py-3">
                      ₹{product.offerPrice}
                    </td>

                    <td className="px-4 py-3">
                      {product.inStock !== undefined
                        ? product.inStock
                          ? "In Stock"
                          : "Out of Stock"
                        : "In Stock"}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="4"
                    className="text-center py-6 text-gray-500"
                  >
                    No Products Available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProductList;