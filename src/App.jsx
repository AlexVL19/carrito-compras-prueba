import { products } from "./mocks/products.json";
import { Products } from "./components/Products";
import { Cart } from "./components/Cart";
import { CartProvider } from "./components/context/cart";

function App() {
  return (
    <>
      <CartProvider>
        <h1>Tienda de Libros 📖</h1>
        <Cart />
        <Products products={products} />
      </CartProvider>
    </>
  );
}

export default App;
