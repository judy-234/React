import storepic from "../assets/store pic.jpg";

function Hero() {
  return (
    <section
      id="home"
      className="bg-gradient-to-r from-blue-100 to-purple-100 py-20"
    >
      <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row items-center">

        <div className="md:w-1/2">

          <h1 className="text-5xl font-bold text-gray-800 leading-tight">
            Welcome to StyleHub
          </h1>

          <p className="mt-6 text-lg text-gray-600">
            Discover the latest fashion, electronics, jewellery, and lifestyle
            products at the best prices.
          </p>

          <button className="mt-8 bg-blue-700 text-white px-8 py-3 rounded-lg hover:bg-blue-900">
            Shop Now
          </button>

        </div>

        <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">

          <img
            src={storepic}
            alt="Online Store"
            className="rounded-xl shadow-2xl w-96"
          />

        </div>

      </div>
    </section>
  );
}

export default Hero;