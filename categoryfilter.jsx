function CategoryFilter({ setCategory }) {
  return (
    <section
      id="categories"
      className="py-16 bg-white"
    >
      <h2 className="text-4xl font-bold text-center mb-8">
        Categories
      </h2>

      <div className="flex justify-center gap-5 flex-wrap">

        <button
          onClick={() => setCategory("all")}
          className="bg-blue-700 text-white px-5 py-2 rounded"
        >
          All
        </button>

        <button
          onClick={() => setCategory("electronics")}
          className="bg-gray-200 px-5 py-2 rounded"
        >
          Electronics
        </button>

        <button
          onClick={() => setCategory("men's clothing")}
          className="bg-gray-200 px-5 py-2 rounded"
        >
          Men's Clothing
        </button>

        <button
          onClick={() => setCategory("women's clothing")}
          className="bg-gray-200 px-5 py-2 rounded"
        >
          Women's Clothing
        </button>

        <button
          onClick={() => setCategory("jewelery")}
          className="bg-gray-200 px-5 py-2 rounded"
        >
          Jewellery
        </button>

      </div>
    </section>
  );
}

export default CategoryFilter;