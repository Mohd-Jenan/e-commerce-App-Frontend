const ViewProductModal = ({ product, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-5 rounded w-96 space-y-2">
        <h2 className="text-xl font-bold mb-2">Product Details</h2>

        <p><b>Title:</b> {product.title}</p>
        <p><b>Price:</b> ${product.price}</p>
        <p><b>Category:</b> {product.category}</p>
        <p><b>Description:</b> {product.description}</p>

        <button
          onClick={onClose}
          className="mt-4 px-4 py-1 bg-gray-700 text-white rounded"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default ViewProductModal;
