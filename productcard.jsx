function ProductCard({ product, cart, setCart }) {

  const handleCart = () => {

    setCart([...cart, product]);

    alert(product.title + " added to cart!");

  };

  return (

    <div className="bg-white rounded-xl shadow-lg p-5 hover:shadow-2xl transition duration-300">

      <img
        src={product.image}
        alt={product.title}
        className="h-48 w-full object-contain"
      />

      <h2 className="text-lg font-bold mt-4">
        {product.title}
      </h2>

      <p className="text-blue-700 font-bold mt-2">
        ₹ {Math.round(product.price * 85)}
      </p>

      <p className="text-gray-600 mt-2">
        {product.category}
      </p>

      <p className="text-sm text-gray-500 mt-2">
        {product.description.substring(0, 60)}...
      </p>

      <button
        onClick={handleCart}
        className="mt-5 w-full bg-blue-700 text-white py-2 rounded-lg hover:bg-blue-900"
      >
        Add to Cart
      </button>

    </div>

  );
}

export default ProductCard;