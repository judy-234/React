import { useState, useEffect } from "react";
import axios from "axios";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import ProductList from "./components/ProductList";
import ProductForm from "./components/ProductForm";
import Footer from "./components/Footer";

function App() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((response) => {
        setProducts(response.data);
      })
      .catch((error) => console.log(error));
  }, []);

  return (
    <>
      <Navbar />

      <Hero />

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <CategoryFilter
        setCategory={setCategory}
      />

      <ProductList
        products={products}
        category={category}
        search={search}
        cart={cart}
        setCart={setCart}
      />

      <ProductForm
        products={products}
        setProducts={setProducts}
      />

      <Footer />
    </>
  );
}

export default App;