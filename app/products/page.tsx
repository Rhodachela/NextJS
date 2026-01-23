import { createProduct } from "../actions/products";

export default function ProductsPage() {
  return (
    <div className="max-w-md">
      <h1 className="text-2xl font-bold mb-6">Add Product</h1>

      <form action={createProduct} className="space-y-4">
        <input
          name="name"
          className="w-full border p-2 rounded"
          placeholder="Product name"
          required
        />

        <input
          name="price"
          type="number"
          className="w-full border p-2 rounded"
          placeholder="Price"
          required
        />

        <input
          name="category"
          className="w-full border p-2 rounded"
          placeholder="Category"
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Save Product
        </button>
      </form>
    </div>
  );
}
