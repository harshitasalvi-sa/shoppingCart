import './App.css';
import ProductList from './components/ProductList';
import Cart from './components/Cart';

function App() {

  return (
    <>
      <div className="layout">
        <ProductList id="productList"/>
        <Cart id="cart"/>
      </div>
    </>
  )
}

export default App
