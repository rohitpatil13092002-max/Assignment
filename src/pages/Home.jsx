import { useEffect, useState } from "react";

import { useFirebase } from "../context/Firebase";

import { useDispatch, useSelector } from "react-redux";

import {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from "../features/cart/cartSlice";

const Home = () => {
  const firebase = useFirebase();

  const dispatch = useDispatch();

  const cart = useSelector((state) => state.cart.cartItems);

  const [products, setProducts] = useState([]);

  useEffect(() => {
    firebase.listAllProducts().then((snapshot) => {
      const productData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setProducts(productData);
    });
  }, []);

  // Billing
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const savings = subtotal > 1000 ? subtotal * 0.1 : 0;

  const finalTotal = subtotal - savings;

  return (
    <div className="container mt-4">
      <h2>Products</h2>

      {/* Product List */}
      <div className="row">
        {products.map((product) => (
          <div key={product.id} className="col-md-4 mb-4">
            <div className="card p-3 shadow">
              <img
                src={product.image}
                alt={product.pname}
                height="200"
                style={{
                  objectFit: "cover",
                }}
              />

              <h4 className="mt-2">{product.pname}</h4>

              <p>₹ {product.price}</p>

              <button
                className="btn btn-primary"
                onClick={() => dispatch(addToCart(product))}
              >
                Add To Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Cart */}
      <div className="mt-5">
        <h2>Cart</h2>

        {cart.length === 0 ? (
          <p>No items in cart</p>
        ) : (
          cart.map((item) => (
            <div key={item.id} className="border p-3 mb-2">
              <h5>{item.pname}</h5>

              <p>₹ {item.price}</p>

              <p>
                Quantity:
                {item.quantity}
              </p>

              <button
                className="btn btn-success me-2"
                onClick={() => dispatch(increaseQuantity(item.id))}
              >
                +
              </button>

              <button
                className="btn btn-warning me-2"
                onClick={() => dispatch(decreaseQuantity(item.id))}
              >
                -
              </button>

              <button
                className="btn btn-danger"
                onClick={() => dispatch(removeFromCart(item.id))}
              >
                Remove
              </button>
            </div>
          ))
        )}
      </div>

      {/* Billing */}
      <div className="card p-4 mt-5 shadow">
        <h2>Billing Summary</h2>

        <p>Subtotal: ₹ {subtotal.toFixed(2)}</p>

        <p>Savings: ₹ {savings.toFixed(2)}</p>

        {savings > 0 && <p className="text-success">10% Discount Applied</p>}

        <h4>Final Total: ₹ {finalTotal.toFixed(2)}</h4>
      </div>
    </div>
  );
};

export default Home;
