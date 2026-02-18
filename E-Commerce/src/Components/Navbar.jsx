import { useEffect, useState } from "react";
import { useAuth } from "../Context/AuthContext";
import { useCart } from "../Context/CartContext";

export default function Navbar({ toggleSidebar }) {
    const { user, logout } = useAuth();
    const { cart } = useCart();

    const [timeLeft, setTimeLeft] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            const session = JSON.parse(localStorage.getItem("session"));

            if (!session) return;

            const remaining = session.expiry - Date.now();

            if (remaining <= 0) {
                logout();
            } else {
                setTimeLeft(Math.floor(remaining / 1000));
            }
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    const totalItems = cart.reduce(
        (acc, item) => acc + item.quantity,
        0
    );

    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    return (
        <div className="bg-blue-600 text-white flex justify-between items-center px-4 sm:px-6 py-4">

            <div className="flex items-center gap-3">
                <button
                    onClick={toggleSidebar}
                    className="md:hidden text-2xl"
                >
                    ☰
                </button>

                <h1 className="text-lg sm:text-xl font-bold">
                    E-Shop
                </h1>
            </div>

            <div className="flex items-center gap-3 sm:gap-6 text-xs sm:text-base">

                <span>Cart ({totalItems})</span>

                <span>
                    {minutes}:{seconds < 10 ? `0${seconds}` : seconds}
                </span>

                <button
                    onClick={logout}
                    className="bg-red-500 px-3 py-1 rounded text-xs sm:text-sm"
                >
                    Logout
                </button>

            </div>
        </div>
    );
}
