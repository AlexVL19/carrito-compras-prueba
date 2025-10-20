import "./cart.css";
import { useId, useState } from "react";
import { useCart } from "./hooks/useCart";

// Creamos un componente para cada item del carrito
function CartItem({ title, price, quantity, addToCart }) {
  return (
    <>
      <div className="cart-item">
        <strong>{title}</strong> - ${price}
        <footer>
          <small>Cantidad: {quantity}</small>
          <button onClick={addToCart}>+</button>
        </footer>
      </div>
    </>
  );
}

export function Cart() {
  const cartCheckbox = useId(); //Creamos un identificador único para este botón
  const { cart, clearCart, addToCart, removeQuantity } = useCart(); //Hook personalizado
  const [purchaseCompleted, setPurchaseCompleted] = useState(false); //Estado que verifica si ya hemos finalizado la compra o no. Falso por defecto

  //Sumamos el precio cada uno de los elementos en el carrito, acorde a su cantidad, dando como resultado un subtotal
  const subtotal = cart.reduce(
    (acc, product) => acc + product.price * product.quantity,
    0
  );

  // Cálculo del impuesto de IVA, dando como resultado un total general de la compra
  const tax = 0.19;
  const taxAmount = subtotal * tax;

  const total = subtotal + taxAmount;

  // En esta función manejamos el estado de compra completada
  const handleCheckout = () => {
    setPurchaseCompleted(true);
    clearCart();

    setTimeout(() => {
      setPurchaseCompleted(false);
    }, 3000);
  };

  /* Renderizamos el carrito. El componente CartItem se encarga de mostrar los productos en el carrito, 
     mientras que mostramos el subtotal y el total dentro de este componente.
  */
  return (
    <>
      <label className="cart-button" htmlFor={cartCheckbox}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path fill="white" d="M24 48C10.7 48 0 58.7 0 72C0 85.3 10.7 96 24 96L69.3 96C73.2 96 76.5 98.8 77.2 102.6L129.3 388.9C135.5 423.1 165.3 448 200.1 448L456 448C469.3 448 480 437.3 480 424C480 410.7 469.3 400 456 400L200.1 400C188.5 400 178.6 391.7 176.5 380.3L171.4 352L475 352C505.8 352 532.2 330.1 537.9 299.8L568.9 133.9C572.6 114.2 557.5 96 537.4 96L124.7 96L124.3 94C119.5 67.4 96.3 48 69.2 48L24 48zM208 576C234.5 576 256 554.5 256 528C256 501.5 234.5 480 208 480C181.5 480 160 501.5 160 528C160 554.5 181.5 576 208 576zM432 576C458.5 576 480 554.5 480 528C480 501.5 458.5 480 432 480C405.5 480 384 501.5 384 528C384 554.5 405.5 576 432 576z"/></svg>
      </label>
      <input id={cartCheckbox} type="checkbox" hidden />

      <aside className="cart">
        {purchaseCompleted ? (
          <div className="thank-you">
            <h3>¡Gracias por tu compra!</h3>
            <p>Tu pedido ha sido procesado correctamente.</p>
          </div>
        ) : (
          <>
            {cart.map((product) => (
              <CartItem
                key={product.id}
                addToCart={() => addToCart(product)}
                {...product}
              />
            ))}

            {cart.length > 0 && (
              <>
                <div className="cart-summary">
                  <div className="cart-line">
                    <span>Subtotal:</span>
                    <strong>${subtotal.toFixed(2)}</strong>
                  </div>
                  <div className="cart-line total">
                    <span>Total:</span>
                    <strong>${total.toFixed(2)}</strong>
                  </div>
                </div>

                <button className="checkout-button" onClick={handleCheckout}>Finalizar Compra</button>
              </>
            )}

            <button className="clear-button" onClick={clearCart}>Limpiar Carrito</button>
            <button className="clear-button" onClick={removeQuantity}>Eliminar un producto</button>
          </>
        )}
      </aside>
    </>
  );
}
