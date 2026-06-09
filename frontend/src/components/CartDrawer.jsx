import { useContext } from "react";
import { useState } from "react";
import CheckoutModal from "./CheckoutModal";
import { CartContext } from "../context/CartContext";

function CartDrawer() {
    const [mostrarFormulario, setMostrarFormulario] = useState(false);

    const {
        cart,
        isCartOpen,
        cerrarCarrito,
        aumentarCantidad,
        disminuirCantidad,
        eliminarProducto,
        vaciarCarrito
    } = useContext(CartContext);

    const total = cart.reduce(
        (acc, item) =>
            acc + Number(item.precio) * item.cantidad,
        0
    );

    return (

        <>

            {isCartOpen && (

                <div
                    className="
                    fixed
                    inset-0
                    bg-black/50
                    z-40
                    "
                    onClick={cerrarCarrito}
                />

            )}

            <div
                className={`
                fixed
                top-0
                right-0
                h-full
                w-[420px]
                bg-stone-950
                text-white
                shadow-2xl
                z-50
                transition-transform
                duration-300
                flex
                flex-col
                ${isCartOpen ? "translate-x-0" : "translate-x-full"}
                `}
            >

                <div
                    className="
                    p-6
                    border-b
                    border-amber-500/20
                    flex
                    justify-between
                    items-center
                    "
                >

                    <h2
                        className="
                        text-2xl
                        font-bold
                        text-amber-200
                        "
                    >
                        Mi Carrito
                    </h2>

                    <button
                        onClick={cerrarCarrito}
                        className="
                        text-xl
                        hover:text-amber-300
                        "
                    >
                        ✕
                    </button>

                </div>

                <div className="flex-1 overflow-y-auto p-5">

                    {cart.length === 0 ? (

                        <div
                            className="
                            h-full
                            flex
                            items-center
                            justify-center
                            text-stone-400
                            "
                        >
                            Tu carrito está vacío
                        </div>

                    ) : (

                        cart.map(item => (

                            <div
                                key={item.id}
                                className="
                                bg-stone-900
                                rounded-2xl
                                p-4
                                mb-4
                                border
                                border-amber-500/10
                                "
                            >

                                <div className="flex gap-3">

                                    <img
                                        src={`http://localhost:5000/uploads/${item.imagen}`}
                                        alt={item.nombre}
                                        className="
                                        w-20
                                        h-20
                                        object-cover
                                        rounded-xl
                                        "
                                    />

                                    <div className="flex-1">

                                        <h3
                                            className="
                                            font-semibold
                                            text-amber-100
                                            "
                                        >
                                            {item.nombre}
                                        </h3>

                                        <p
                                            className="
                                            text-sm
                                            text-stone-400
                                            "
                                        >
                                            ${item.precio}
                                        </p>

                                    </div>

                                </div>

                                <div
                                    className="
                                    flex
                                    justify-between
                                    items-center
                                    mt-4
                                    "
                                >

                                    <div
                                        className="
                                        flex
                                        items-center
                                        gap-2
                                        "
                                    >

                                        <button
                                            onClick={() => disminuirCantidad(item.id)}
                                            className="
                                            w-8
                                            h-8
                                            rounded-full
                                            bg-stone-800
                                            "
                                        >
                                            -
                                        </button>

                                        <span>
                                            {item.cantidad}
                                        </span>

                                        <button
                                            onClick={() => aumentarCantidad(item.id)}
                                            className="
                                            w-8
                                            h-8
                                            rounded-full
                                            bg-stone-800
                                            "
                                        >
                                            +
                                        </button>

                                    </div>

                                    <button
                                        onClick={() => eliminarProducto(item.id)}
                                        className="
                                        text-red-400
                                        hover:text-red-300
                                        "
                                    >
                                        🗑
                                    </button>

                                </div>

                            </div>

                        ))

                    )}

                </div>

                {cart.length > 0 && (

                    <div
                        className="
                        border-t
                        border-amber-500/20
                        p-6
                        "
                    >

                        <div
                            className="
                            flex
                            justify-between
                            text-lg
                            font-semibold
                            mb-5
                            "
                        >

                            <span>Total</span>

                            <span className="text-amber-300">
                                ${total.toFixed(2)}
                            </span>

                        </div>

                        <button
                            onClick={() => {
                                console.log("ABRIR MODAL");
                                setMostrarFormulario(true);
                            }}
                            className="
    w-full
    bg-amber-500
    text-black
    py-3
    rounded-xl
    font-semibold
    hover:bg-amber-400
    transition
    "
                        >
                            Confirmar Pedido
                        </button>

                        <button
                            onClick={vaciarCarrito}
                            className="
                            w-full
                            mt-3
                            border
                            border-red-500
                            text-red-400
                            py-3
                            rounded-xl
                            hover:bg-red-500
                            hover:text-white
                            transition
                            "
                        >
                            Vaciar Carrito
                        </button>

                    </div>

                )}

            </div>
            <CheckoutModal
                abierto={mostrarFormulario}
                cerrar={() => setMostrarFormulario(false)}
                confirmar={async (datos) => {

                    try {

                        const respuesta = await fetch(
                            "http://localhost:5000/api/pedidos",
                            {
                                method: "POST",
                                headers: {
                                    "Content-Type": "application/json"
                                },
                                body: JSON.stringify({
                                    ...datos,
                                    total,
                                    productos: cart
                                })
                            }
                        );

                        const resultado = await respuesta.json();
                        const productosTexto = cart
                            .map(item =>
                                `🫔 ${item.nombre} x${item.cantidad}`
                            )
                            .join("\n");

                        const mensaje = `
Hola Tamales El Canalejo

Pedido #${resultado.pedidoId}

Cliente: ${datos.nombre} ${datos.apellido}

📞 Teléfono:
${datos.telefono}

${productosTexto}

💰 Total: $${total.toFixed(2)}

📅 Fecha de entrega:
${datos.fecha_entrega}

🕒 Hora:
${datos.hora_entrega}

📍 Dirección:
${datos.direccion}

📝 Comentarios:
${datos.comentarios}
`;

                        const numero = "+52 1 55 4011 6749";

                        window.open(
                            `https://api.whatsapp.com/send?phone=${numero}&text=${encodeURIComponent(mensaje)}`,
                            "_blank"
                        );
                        alert("Pedido guardado correctamente");

                        console.log(resultado);

                        setMostrarFormulario(false);

                        vaciarCarrito();

                    } catch (error) {

                        console.log(error);

                        alert("Error al guardar pedido");

                    }

                }}
            />

        </>

    );

}

export default CartDrawer;