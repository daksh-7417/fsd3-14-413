import { useEffect, useState } from "react";

const Products = () => {
  const [products, setProducts] = useState([]);
  const loadProducts = async () => {
    try {
      const res = await fetch("https://dummyjson.com/products");
      const data = await res.json();
      setProducts(data.products);
      console.log(data.products);
    } catch (error) {
      console.log("Error:", error);
    }
  };
  useEffect(() => {
    loadProducts();
  }, []);

//   return (
//     <>
//       <h1>Total {products.length} Products found </h1>
//       {
//         products.map((item)=>(
//             <>
//             <img src={item.thumbnail} />
//             <h2>{item.title}</h2>
//             <p>{item.description}</p>
//             <h3>rating: {item.rating}</h3>
//             <button>Add to cart</button>
//             </>
//         ))
//       }
//     </>
//   );
return (
  <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-100 p-6 md:p-10">

    {/* Header */}
    <div className="text-center mb-12">
      <span className="inline-block bg-green-200 text-green-800 px-5 py-2 rounded-full text-sm font-bold mb-4 shadow-sm">
        ✨ PREMIUM COLLECTION
      </span>

      <h1 className="text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-green-700 via-emerald-600 to-teal-600 bg-clip-text text-transparent">
        🛍️ Our Products
      </h1>

      <p className="text-gray-600 mt-4 text-lg">
        Discover amazing products at amazing prices!
      </p>

      <div className="w-24 h-1.5 bg-gradient-to-r from-green-500 to-teal-500 mx-auto mt-5 rounded-full"></div>
    </div>

    {/* Product Count */}
    <div className="flex justify-between items-center mb-8 flex-wrap gap-3">
      <h2 className="text-xl md:text-2xl font-bold text-green-900">
        Explore Our Collection
      </h2>

      <span className="bg-white text-emerald-700 px-5 py-2 rounded-full shadow-md font-bold border border-green-200">
        {products.length} Products Found
      </span>
    </div>

    {/* Product Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">

      {products.map((item) => (
        <div
          key={item.id}
          className="group bg-white/90 backdrop-blur-sm rounded-3xl overflow-hidden border border-green-100 shadow-lg hover:shadow-2xl hover:shadow-green-300/50 hover:-translate-y-3 transition-all duration-500"
        >

          {/* Image Section */}
          <div className="relative bg-gradient-to-br from-green-100 via-emerald-50 to-teal-100 p-5 overflow-hidden">

            <span className="absolute top-4 left-4 bg-white text-green-700 text-xs font-bold px-3 py-1.5 rounded-full shadow-md z-10">
              NEW ✨
            </span>

            <img
              src={item.thumbnail}
              alt={item.title}
              className="w-full h-56 object-contain group-hover:scale-110 transition-transform duration-500 drop-shadow-lg"
            />

            <div className="absolute bottom-3 right-4 bg-white/90 text-green-700 text-xs font-bold px-3 py-1 rounded-full shadow">
              ⭐ Top Rated
            </div>
          </div>

          {/* Product Details */}
          <div className="p-6">

            <h2 className="text-xl font-extrabold text-gray-800 mb-3 line-clamp-1 group-hover:text-emerald-700 transition-colors">
              {item.title}
            </h2>

            <p className="text-gray-500 text-sm leading-relaxed mb-5 line-clamp-3">
              {item.description}
            </p>

            {/* Rating and Availability */}
            <div className="flex items-center justify-between mb-6">

              <span className="flex items-center gap-1 bg-amber-100 text-amber-700 px-3 py-2 rounded-xl text-sm font-bold">
                ⭐ {item.rating}
              </span>

              <span className="flex items-center gap-2 text-green-700 text-sm font-semibold">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                In Stock
              </span>

            </div>

            {/* Add to Cart Button */}
            <button
              className="w-full bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 text-white font-bold py-3.5 rounded-2xl shadow-md shadow-green-200 hover:shadow-xl hover:shadow-green-300 hover:brightness-110 active:scale-95 transition-all duration-300"
            >
              🛒 Add to Cart
            </button>

          </div>

        </div>
      ))}

    </div>

    {/* Footer */}
    <div className="text-center mt-16 py-6 border-t border-green-200">
      <p className="text-green-800 font-semibold">
        💚 Thank you for exploring our collection!
      </p>
      <p className="text-gray-500 text-sm mt-2">
        Quality Products • Amazing Experience
      </p>
    </div>

  </div>
);
};
export default Products;