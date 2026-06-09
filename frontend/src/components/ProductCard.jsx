import { useContext } from "react";
import { CartContext } from "../context/CartContext";
function ProductCard({ producto }) {
    const { agregarAlCarrito } = useContext(CartContext);

    return (

        <div
            className="
            bg-white
            rounded-3xl
            overflow-hidden
            shadow-xl
            hover:shadow-2xl
            hover:-translate-y-2
            transition-all
            duration-300
            "
        >

            <div className="overflow-hidden">

                <img
                    src={`http://localhost:5000/uploads/${producto.imagen}`}
                    alt={producto.nombre}
                    className="
                    h-64
                    w-full
                    object-cover
                    hover:scale-110
                    transition-transform
                    duration-500
                    "
                />

            </div>

            <div className="p-6">

                <span
                    className="
                    bg-amber-100
                    text-amber-700
                    px-3
                    py-1
                    rounded-full
                    text-sm
                    font-semibold
                    "
                >
                    {producto.categoria}
                </span>

                <h2
                    className="
                    text-2xl
                    font-bold
                    mt-4
                    text-gray-800
                    "
                >
                    {producto.nombre}
                </h2>

                <p
                    className="
                    text-gray-500
                    mt-3
                    leading-relaxed
                    "
                >
                    {producto.descripcion}
                </p>

                <div
                    className="
flex
items-center
justify-between
mt-6
pt-4
border-t
border-stone-200
"
                >

                    <div>

                        <p
                            className="
        text-xs
        uppercase
        tracking-widest
        text-stone-400
        "
                        >
                            Precio
                        </p>

                        <span
                            className="
        text-lg
        font-medium
        text-amber-700
        "
                        >
                            ${producto.precio}
                        </span>

                    </div>

                   <button
    onClick={() => agregarAlCarrito(producto)}
    className="
    border
    border-amber-500
    text-amber-700
    px-4
    py-2
    rounded-full
    text-sm
    font-medium
    hover:bg-amber-500
    hover:text-white
    transition-all
    duration-300
    "
>
    Agregar
</button>

                </div>

            </div>

        </div>

    );

}

export default ProductCard; 