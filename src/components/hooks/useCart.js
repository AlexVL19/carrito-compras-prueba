import { useContext } from "react";
import { CartContext } from "../context/cart";

// Creamos un hook personalizado con base al contexto que damos en context/cart.jsx
export const useCart = () => {
    const cart = useContext(CartContext)

    return cart
}