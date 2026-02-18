import { useCart } from "../Context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="border rounded-xl p-4 shadow hover:shadow-lg transition">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="h-40 mx-auto object-contain"
      />

      <h2 className="font-semibold mt-3 line-clamp-2">
        {product.title}
      </h2>

      <p className="text-lg font-bold mt-2">
        {product.price}
      </p>

      <button
        onClick={() => addToCart(product)}
        className="mt-3 w-full bg-blue-600 text-white py-2 rounded-lg"
      >
        Add to Cart
      </button>
    </div>
  );
}
