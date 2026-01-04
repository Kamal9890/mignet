import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import axios from "axios";

export default function Checkout() {
  const { cart } = useContext(CartContext);
  const [email, setEmail] = useState("");

  const handleCheckout = async () => {
    if (!email) {
      alert("Email is required");
      return;
    }

    const res = await axios.post("http://localhost:5000/api/checkout", {
      cart,
      email,
    });

    window.location.href = res.data.url;
  };

  return (
    <div className="p-6">
      <input
        type="email"
        placeholder="Enter Email"
        className="border p-2 w-full"
        onChange={(e) => setEmail(e.target.value)}
      />
      <button
        className="bg-green-600 text-white px-6 py-2 mt-4"
        onClick={handleCheckout}
      >
        Proceed to Checkout
      </button>
    </div>
  );
}
