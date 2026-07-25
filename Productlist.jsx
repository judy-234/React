import ProductCard from "./ProductCard";

function ProductList({
  products,
  category,
  search,
  cart,
  setCart,
}) {

  const filteredProducts = products.filter((product) => {

    const categoryMatch =
      category === "all" ||
      product.category === category;

    const searchMatch =
      product.title
        .toLowerCase()
        .includes(search.toLowerCase());

    return categoryMatch && searchMatch;

  });

  return (
    <section
      id="products"
      className="bg-gray-100 py-16"
    >

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-10">
          Featured Products
        </h2>

        {filteredProducts.length === 0 ? (

          <h2 className="text-center text-2xl font-semibold">
            No Products Found
          </h2>

        ) : (

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

            {filteredProducts.map((product) => (

              <ProductCard
                key={product.id}
                product={product}
                cart={cart}
                setCart={setCart}
              />

            ))}

          </div>

        )}

      </div>

    </section>
  );
}

export default ProductList;