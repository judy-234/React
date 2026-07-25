function SearchBar({ search, setSearch }) {
  return (
    <section className="bg-white py-8">

      <div className="max-w-7xl mx-auto px-6">

        <input
          type="text"
          placeholder="Search Products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border rounded-lg p-4 text-lg"
        />

      </div>

    </section>
  );
}

export default SearchBar;