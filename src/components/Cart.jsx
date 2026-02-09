import { useDispatch, useSelector } from "react-redux";
import {removeFromCart,increaseQty,decreaseQty} from "../features/cart/cartSlice";

const Cart = () => {
  const { items } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity
    ,0);

  return (
    <div>
      <h2>Cart</h2>
      {items.map(item => (
        <div key={item.id}>
          {item.title} : {item.quantity}
          <button onClick={() => dispatch(increaseQty(item.id))}>+</button>
          <button onClick={() => dispatch(decreaseQty(item.id))}>-</button>
          <button onClick={() => dispatch(removeFromCart(item.id))}>❌</button>
        </div>
      ))}
      <h3>Total: ₹{total.toFixed(2)}</h3>
    </div>
  );
};

export default Cart;


// import React from 'react'
// import ProductCard from './ProductCard';
// import { useSelector } from 'react-redux';

// const Cart = () => {
//   const state = useSelector(state => state.products.products);
//   return (
//     <div id="cart">
//       <h2>Cart</h2>
//       <div className="cartList">
//         <div className="product-grid">
//         {state.map(product => (
//           <ProductCard
//             key = {product.id}
//             id = {product.id}
//             name={product.name}
//             description = {product.description}
//             price={product.price}
//             image={product.image}
//             inStock={product.inStock}
//           ></ProductCard>
//         ))
//       }
//       </div>
//       </div>
//     </div>
//   )
// }

// export default Cart;