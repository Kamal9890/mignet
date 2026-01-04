import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function Navbar() {
  const { cart } = useContext(CartContext);

  return (
    <nav className="flex justify-between items-center p-4 bg-black text-white">
      <Link to="/" className="text-xl font-bold">
        MyStore
      </Link>

      <Link to="/checkout">
        🛒 Cart <span className="ml-2 bg-red-500 px-2 rounded">{cart.length}</span>
      </Link>
    </nav>
  );
}
