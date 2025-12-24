import { useState } from "react";
import { Link } from "react-router-dom";
import ViewProductModal from "./ViewProductModal";
import UpdateProductModal from "./UpdateProductModal";

const ProductTable = ({
  products,
  setProducts,
  limit,
  setLimit,
  sort,
  setSort,
}) => {
  const [viewProduct, setViewProduct] = useState(null);
  const [editProduct, setEditProduct] = useState(null);

  const handleDelete = (product) => {
    const updated = products.filter((p) => p.id !== product.id);
    setProducts(updated);
  };

  const handleUpdate = (updatedProduct) => {
    const updated = products.map((p) =>
      p.id === updatedProduct.id ? updatedProduct : p
    );
    setProducts(updated);
  };

  return (
    <>
     
      <div className="flex justify-between items-center mb-4">
        <select
          value={limit}
          onChange={(e) => setLimit(Number(e.target.value))}
          className="border px-2 py-1 rounded text-sm"
        >
          <option value={5}>5 Products</option>
          <option value={10}>10 Products</option>
          <option value={15}>15 Products</option>
          <option value={20}>20 Products</option>
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="border px-2 py-1 rounded text-sm"
        >
          <option value="asc">Sort: Ascending</option>
          <option value="desc">Sort: Descending</option>
        </select>
      </div>

      {/* 🔹 PRODUCT GRID */}
      <div className="grid gap-4 lg:grid-cols-4 sm:grid-cols-2">
        {products.map((p) => (
          <div
            key={p.id}
            className="border rounded shadow-sm hover:shadow-md transition bg-white"
          >
            <div className="h-40 w-full overflow-hidden rounded-t">
              <Link to={`/products/${p.id}`}>
                <img
                  src={p.image}
                  alt={p.title}
                  className="h-full w-full object-cover"
                />
              </Link>
            </div>

            <div className="p-3 space-y-1">
              <h3 className="font-semibold text-sm line-clamp-1">
                {p.title}
              </h3>

              <p className="text-gray-800 font-medium text-sm">
                ${p.price}
              </p>

              <p className="text-xs text-gray-500">
                {p.category}
              </p>

              <div className="flex justify-between pt-2 text-xs">
                <button
                  onClick={() => setViewProduct(p)}
                  className="text-blue-500 hover:underline"
                >
                  View
                </button>

                <button
                  onClick={() => setEditProduct(p)}
                  className="text-yellow-600 hover:underline"
                >
                  Update
                </button>

                <button
                  onClick={() => handleDelete(p)}
                  className="text-red-600 hover:underline"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 🔹 MODALS */}
      {viewProduct && (
        <ViewProductModal
          product={viewProduct}
          onClose={() => setViewProduct(null)}
        />
      )}

      {editProduct && (
        <UpdateProductModal
          product={editProduct}
          onClose={() => setEditProduct(null)}
          onUpdate={handleUpdate}
        />
      )}
    </>
  );
};

export default ProductTable;

