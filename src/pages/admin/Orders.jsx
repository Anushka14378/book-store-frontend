import { useContext } from "react";
import { AppContext } from "../../context/AppContext";

const Orders = () => {
  const { booksData } = useContext(AppContext);

  return (
    <div className="flex-1 py-10 flex flex-col">
      <div className="w-full md:p-10 p-4">
        <h2 className="pb-4 text-lg font-medium">All Orders</h2>

        <div className="flex flex-col items-center max-w-4xl w-full overflow-hidden rounded-md bg-white border border-gray-300">
          <table className="w-full table-auto">
            <thead className="text-gray-900 text-sm text-left bg-gray-100">
              <tr>
                <th className="px-4 py-3 font-semibold">Product</th>
                <th className="px-4 py-3 font-semibold">Category</th>
                <th className="px-4 py-3 font-semibold">Selling Price</th>
                <th className="px-4 py-3 font-semibold">In Stock</th>
              </tr>
            </thead>

            <tbody className="text-sm text-gray-500">
              {booksData.map((product, index) => (
                <tr
                  key={product._id || index}
                  className="border-t border-gray-300"
                >
                  <td className="px-4 py-3 flex items-center gap-3">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-16 h-20 object-cover border rounded"
                    />
                    <span>{product.name}</span>
                  </td>

                  <td className="px-4 py-3">{product.category}</td>

                  <td className="px-4 py-3">₹{product.offerPrice}</td>

                  <td className="px-4 py-3">
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        className="sr-only peer"
                        defaultChecked={product.inStock}
                      />

                      <div className="w-12 h-7 bg-gray-300 rounded-full peer-checked:bg-blue-600 transition"></div>

                      <div className="absolute left-1 top-1 w-5 h-5 bg-white rounded-full transition-transform peer-checked:translate-x-5"></div>
                    </label>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Orders;