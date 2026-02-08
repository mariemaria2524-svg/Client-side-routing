import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Cart() {
  const { cart } = useContext(CartContext);

  return (
    <div>
      <h1>Cart</h1>

      {cart.length === 0 && <p>Cart is empty</p>}

      {cart.map((item, index) => (
        <p key={index}>{item.title} - ${item.price}</p>
      ))}

      <Link to="/checkout">
        <button>Go to Checkout</button>
      </Link>
    </div>
  );
};

export default Cart;