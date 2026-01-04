import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="border rounded shadow p-4">
      <img src={product.image} className="h-40 w-full object-cover" />
      <h3 className="font-bold mt-2">{product.name}</h3>
      <p>₹{product.price}</p>
      <button
        className="bg-blue-600 text-white px-4 py-2 mt-2 w-full"
        onClick={() => addToCart(product)}
      >
        Add to Cart
      </button>
    </div>
  );
}
