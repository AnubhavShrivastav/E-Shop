import { useState } from "react";
import Navbar from "../Components/Navbar";
import Sidebar from "../Components/Sidebar";
import { useCart } from "../Context/CartContext";

export default function Cart() {
  const { cart, updateQuantity, removeFromCart } = useCart();
  const [isOpen, setIsOpen] = useState(false);

  const getNumericPrice = (price) => {
    if (typeof price === "number") return price;
    return Number(price.replace(/[₹,]/g, ""));
  };

  const total = cart.reduce((acc, item) => {
    const price = getNumericPrice(item.price);
    return acc + price * item.quantity;
  }, 0);

  return (
    <div>
      \      <Navbar toggleSidebar={() => setIsOpen(!isOpen)} />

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
            Your Cart
          </h2>

          {cart.length === 0 ? (
            <p className="text-gray-500">Your cart is empty</p>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => {
                const price = getNumericPrice(item.price);
                const subtotal = price * item.quantity;

                return (
                  <div
                    key={item.id}
                    className="border p-4 rounded-lg flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4"
                  >
                    <div>
                      <h3 className="font-semibold">{item.title}</h3>

                      <p>
                        ₹ {price.toLocaleString("en-IN")}
                      </p>

                      <p>
                        Subtotal: ₹{" "}
                        {subtotal.toLocaleString("en-IN")}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 flex-wrap">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, "dec")
                        }
                        className="bg-gray-300 px-3 py-1 rounded"
                      >
                        -
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() =>
                          updateQuantity(item.id, "inc")
                        }
                        className="bg-gray-300 px-3 py-1 rounded"
                      >
                        +
                      </button>

                      <button
                        onClick={() =>
                          removeFromCart(item.id)
                        }
                        className="bg-red-500 text-white px-3 py-1 rounded"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                );
              })}

              <div className="mt-6 text-right">
                <h3 className="text-lg md:text-xl font-bold">
                  Total: ₹ {total.toLocaleString("en-IN")}
                </h3>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
