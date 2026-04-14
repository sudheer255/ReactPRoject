import React from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../features/cart/cartSlice';

const products = [
  { id: 1, name: "Book", price: 100 },
  { id: 2, name: "Pen", price: 20 },
  { id: 3, name: "Laptop", price: 50000 }
];

const ProductList = () => {
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Products</h2>

      {products.map(item => (
        <div key={item.id}>
          <p>{item.name} - ₹{item.price}</p>
          <button onClick={() => dispatch(addToCart(item))}>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
};

export default ProductList;