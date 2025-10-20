import { createContext, useState } from "react";

export const CartContext = createContext()

// Se utiliza un contexto para poder pasar propiedades y datos entre el componente de los productos y el del carrito.
export function CartProvider ({ children }) {
    // Estado del carrito
    const [cart, setCart] = useState([]);

    // Permite añadir productos al carrito encontrando su ID
    const addToCart = product => {
        const productInCart = cart.findIndex(item => item.id === product.id)

        // Si se quisiese añadir más productos, duplicamos el mismo objeto y guardamos el estado
        if (productInCart >= 0) {
            const newCart = structuredClone(cart)
            newCart[productInCart].quantity += 1
            return setCart(newCart)
        }

        setCart(prevState => ([
            ...prevState,
            {
                ...product,
                quantity: 1
            }
        ]))
    }

    // Se borra del estado el elemento que coincida con esa ID
    const removeFromCart = product => {
        setCart(prevState => prevState.filter(item => item.id !== product.id))
        cart.filter(item => item.id !== product.id)
    }

    // Para borrar todos los elementos del carrito, se llama la función setCart para asignar un nuevo estado vacío
    const clearCart = () => {
        setCart([]);
    }

    const removeQuantity = () => {
        const productsInCart = cart.map(products => {
            return {
                ...products,
                quantity: products.quantity - 1
            }
        });

        return setCart(productsInCart);
    }

    // Devolvemos las funciones que le queramos pasar al proveedor para que pase las funciones al componente principal
    return (
        <CartContext.Provider value={{
            cart,
            addToCart,
            clearCart,
            removeFromCart,
            removeQuantity
        }}>
            {children}
        </CartContext.Provider>
    )
}