import { useEffect, useState } from "react";
import Navbar from "../Components/Navbar";
import Sidebar from "../Components/Sidebar";
import ProductCard from "../Components/ProductCart";

export default function Product() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const convertToINR = (price) => {
    const inr = price * 83;
    return `₹ ${inr.toLocaleString("en-IN")}`;
  };

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        const updatedProducts = data.products.map((product) => ({
          ...product,
          price: convertToINR(product.price),
        }));

        setProducts(updatedProducts);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <Navbar toggleSidebar={() => setIsOpen(!isOpen)} />

      <div className="flex relative">

        {isOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-40 z-40 md:hidden"
            onClick={() => setIsOpen(false)}
          />
        )}

        <div
          className={`fixed md:static top-0 left-0 h-full z-50 transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0`}
        >
          <Sidebar />
        </div>

        <div className="flex-1 p-4 md:p-6 w-full">
          <h2 className="text-xl md:text-2xl font-bold mb-6">
            Products
          </h2>

          {loading && <p>Loading products...</p>}
          {error && <p>Error loading products</p>}

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
