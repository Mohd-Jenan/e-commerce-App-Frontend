import { useState } from "react";

const UpdateProductModal = ({ product, onClose, onUpdate }) => {
  const [form, setForm] = useState(product);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    onUpdate(form);
    alert("Updated Product:\n" + JSON.stringify(form, null, 2));
    console.log("Updated Product:", form);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-5 rounded w-96 space-y-2">
        <h2 className="text-xl font-bold">Update Product</h2>

        <input name="title" value={form.title} onChange={handleChange} className="input" />
        <input name="price" value={form.price} onChange={handleChange} className="input" />
        <input name="category" value={form.category} onChange={handleChange} className="input" />
        <textarea name="description" value={form.description} onChange={handleChange} className="input" />

        <div className="flex justify-end gap-3 pt-2">
          <button onClick={onClose}>Cancel</button>
          <button onClick={handleSubmit} className="bg-blue-600 text-white px-3 py-1 rounded">
            Update
          </button>
        </div>
      </div>
    </div>
  );
};

export default UpdateProductModal;
