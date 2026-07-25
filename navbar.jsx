function Navbar() {
  return (
    <nav className="bg-blue-700 text-white p-5 sticky top-0">

      <div className="max-w-7xl mx-auto flex justify-between items-center">

        <h1 className="text-3xl font-bold">
          StyleHub
        </h1>

        <ul className="flex gap-8 text-lg">

          <li>
            <a href="#products" className="hover:text-yellow-300">
              Products
            </a>
          </li>

          <li>
            <a href="#categories" className="hover:text-yellow-300">
              Categories
            </a>
          </li>

          <li>
            <a href="#contact" className="hover:text-yellow-300">
              Contact
            </a>
          </li>

        </ul>

      </div>

    </nav>
  );
}

export default Navbar;