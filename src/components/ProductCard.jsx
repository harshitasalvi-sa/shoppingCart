import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  return (
    <div style={{ border: "1px solid #ccc", padding: "10px" }}>
      <img src={product.images} height="100" />
      <h4>{product.title}</h4>
      <p>₹{product.price}</p>
      <button onClick={() => dispatch(addToCart(product))}>
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;


// import { useDispatch, useSelector } from "react-redux";
// import Counter from "./Counter";
// import "./ProductCard.css";
// import { addToCart } from "../features/cart/cartSlice";

// const ProductCard = ({ id, name, description, price, image, inStock }) => {
//     const state = useSelector(state => state.cart.items);
//     const dispatch = useDispatch();
//   function handleBuy(){
//     alert("You will be redirected to Buy Now page! 💸")
//   }
//   return (
//     <div className="product-card">
//       <img src={image} alt={name} />

//       <div className="product-info">

//           <h3>{name}</h3>

//         <p className="desc">{description}</p>
//         <p className="price">₹{price}</p>

//         <button
//           className={`buy-btn ${!inStock ? "disabled" : ""}`}
//           disabled={!inStock}
//           onClick={handleBuy}
//         >
//           {inStock ? "Buy Now" : "Out of Stock"}
//         </button>
//         <button onClick={()=>dispatch(addToCart(id))}>Add to Cart</button>
//       </div>
//     </div>
//   );
// };

// export default ProductCard;
