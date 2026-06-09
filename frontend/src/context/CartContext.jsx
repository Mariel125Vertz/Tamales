import { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {

    const [cart, setCart] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);

    const agregarAlCarrito = (producto) => {

        const existe = cart.find(
            item => item.id === producto.id
        );

        if (existe) {
            return;
        }

        setCart([
            ...cart,
            {
                ...producto,
                cantidad: 1
            }
        ]);

    };

    const aumentarCantidad = (id) => {

        setCart(
            cart.map(item =>
                item.id === id
                    ? {
                        ...item,
                        cantidad: item.cantidad + 1
                    }
                    : item
            )
        );

    };

    const disminuirCantidad = (id) => {

        setCart(
            cart
                .map(item =>
                    item.id === id
                        ? {
                            ...item,
                            cantidad: item.cantidad - 1
                        }
                        : item
                )
                .filter(item => item.cantidad > 0)
        );

    };

    const eliminarProducto = (id) => {

        setCart(
            cart.filter(item => item.id !== id)
        );

    };

    const vaciarCarrito = () => {

        setCart([]);

    };

    const abrirCarrito = () => {

        setIsCartOpen(true);

    };

    const cerrarCarrito = () => {

        setIsCartOpen(false);

    };

    return (

        <CartContext.Provider
            value={{
                cart,
                agregarAlCarrito,
                aumentarCantidad,
                disminuirCantidad,
                eliminarProducto,
                vaciarCarrito,
                isCartOpen,
                abrirCarrito,
                cerrarCarrito
            }}
        >
            {children}
        </CartContext.Provider>

    );

};