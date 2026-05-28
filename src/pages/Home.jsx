import React from "react";

import { useDispatch, useSelector } from "react-redux";

import products from "../data/products";

import {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
} from "../features/cart/cartSlice";

const ProductList = () => {
  const dispatch = useDispatch();

  const { cartItems, totalAmount } = useSelector((state) => state.cart);

  const getItemQuantity = (id) => {
    const item = cartItems.find((product) => product.id === id);

    return item ? item.quantity : 0;
  };

  return (
    <div
      style={{
        backgroundColor: "#f5f5f5",
        minHeight: "100vh",
        padding: "30px",
        fontFamily: "Arial",
      }}
    >
      {/* HEADER */}

      <h1
        style={{
          textAlign: "center",
          marginBottom: "40px",
          color: "#333",
        }}
      >
        Grocery Store Offers
      </h1>

      {/* PRODUCTS */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "25px",
        }}
      >
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              backgroundColor: "#fff",
              borderRadius: "15px",
              padding: "20px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              transition: "0.3s",
            }}
          >
            {/* IMAGE */}

            <img
              src={product.image}
              alt={product.name}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "cover",
                borderRadius: "10px",
              }}
            />

            {/* PRODUCT NAME */}

            <h2
              style={{
                marginTop: "15px",
                color: "#222",
              }}
            >
              {product.name}
            </h2>

            {/* PRICE */}

            <h3
              style={{
                color: "#666",
              }}
            >
              ₹{product.price}
            </h3>

            {/* OFFERS */}

            {product.offer === "BUY1GET1" && (
              <p
                style={{
                  color: "green",
                  fontWeight: "bold",
                }}
              >
                Buy 1 Get 1 Free
              </p>
            )}

            {product.offer === "HALF_PRICE_WITH_SOUP" && (
              <p
                style={{
                  color: "orange",
                  fontWeight: "bold",
                }}
              >
                Buy Soup → Bread Half Price
              </p>
            )}

            {product.offer === "THIRD_OFF" && (
              <p
                style={{
                  color: "blue",
                  fontWeight: "bold",
                }}
              >
                33% OFF
              </p>
            )}

            {/* BUTTON */}

            <button
              onClick={() => dispatch(addToCart(product))}
              style={{
                width: "100%",
                padding: "12px",
                backgroundColor: "#222",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                marginTop: "10px",
                fontSize: "16px",
              }}
            >
              Add To Cart
            </button>

            {/* QUANTITY */}

            <p
              style={{
                marginTop: "10px",
                textAlign: "center",
              }}
            >
              Quantity: {getItemQuantity(product.id)}
            </p>
          </div>
        ))}
      </div>

      {/* CART SECTION */}

      <div
        style={{
          marginTop: "50px",
          backgroundColor: "#fff",
          padding: "20px",
          borderRadius: "15px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        }}
      >
        <h2
          style={{
            marginBottom: "20px",
          }}
        >
          Cart Items
        </h2>

        {cartItems.length === 0 ? (
          <h3>Cart is Empty</h3>
        ) : (
          cartItems.map((item) => (
            <div
              key={item.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom: "1px solid #ddd",
                padding: "15px 0",
              }}
            >
              {/* LEFT */}

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "15px",
                }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  style={{
                    width: "80px",
                    height: "80px",
                    objectFit: "cover",
                    borderRadius: "10px",
                  }}
                />

                <div>
                  <h3>{item.name}</h3>
                  <p>₹{item.price}</p>
                </div>
              </div>

              {/* RIGHT */}

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <button
                  onClick={() => dispatch(decreaseQuantity(item.id))}
                  style={{
                    padding: "8px 12px",
                    cursor: "pointer",
                  }}
                >
                  -
                </button>

                <span>{item.quantity}</span>

                <button
                  onClick={() => dispatch(increaseQuantity(item.id))}
                  style={{
                    padding: "8px 12px",
                    cursor: "pointer",
                  }}
                >
                  +
                </button>
              </div>
            </div>
          ))
        )}

        {/* TOTAL */}

        <h1
          style={{
            textAlign: "right",
            marginTop: "20px",
            color: "#222",
          }}
        >
          Total: ₹{totalAmount}
        </h1>
      </div>
    </div>
  );
};

export default ProductList;
