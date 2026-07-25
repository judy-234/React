import { useState } from "react";

function ProductForm({ products, setProducts }) {
  const [product, setProduct] = useState({
    name: "",
    category: "",
    price: "",
    quantity: "",
    description: "",
  });

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newProduct = {
      id: products.length + 1,
      title: product.name,
      price: Number(product.price),
      category: product.category,
      description: product.description,
      image:
        "https://via.placeholder.com/250x250.png?text=" +
        encodeURIComponent(product.name),
    };

    setProducts([...products, newProduct]);

    alert("Product Added Successfully!");

    setProduct({
      name: "",
      category: "",
      price: "",
      quantity: "",
      description: "",
    });
  };

  return (
    <section className="max-w-7xl mx-auto py-16 px-6">

      <h2 className="text-4xl font-bold text-center mb-10">
        Add New Product
      </h2>

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-xl p-8"
      >

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <input
            type="text"
            name="name"
            placeholder="Product Name"
            value={product.name}
            onChange={handleChange}
            className="border p-3 rounded-lg"
            required
          />

          <input
            type="text"
            name="category"
            placeholder="Category"
            value={product.category}
            onChange={handleChange}
            className="border p-3 rounded-lg"
            required
          />

          <input
            type="number"
            name="price"
            placeholder="Price"
            value={product.price}
            onChange={handleChange}
            className="border p-3 rounded-lg"
            required
          />

          <input
            type="number"
            name="quantity"
            placeholder="Quantity"
            value={product.quantity}
            onChange={handleChange}
            className="border p-3 rounded-lg"
            required
          />

          <textarea
            name="description"
            placeholder="Description"
            value={product.description}
            onChange={handleChange}
            className="border p-3 rounded-lg md:col-span-2"
            rows="3"
          ></textarea>

        </div>

        <button
          type="submit"
          className="bg-blue-700 text-white px-8 py-3 rounded-lg mt-6 hover:bg-blue-900"
        >
          Add Product
        </button>

      </form>

    </section>
  );
}

export default ProductForm;
          