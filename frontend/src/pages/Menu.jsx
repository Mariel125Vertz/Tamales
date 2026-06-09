import { useEffect, useState } from "react";

import ProductCard from "../components/ProductCard";
import { obtenerProductos } from "../services/productosService";

import portada from "../assets/portada.jpg";

function Menu() {

    const [productos, setProductos] = useState([]);
    const [categoria, setCategoria] = useState("Tamales");

 useEffect(() => {

    const cargarProductos = async () => {

        const data = await obtenerProductos();

        setProductos(data);

    };

    cargarProductos();

    const intervalo = setInterval(() => {

        cargarProductos();

    }, 3000);

    return () => clearInterval(intervalo);

}, []);

    const cargarProductos = async () => {

        const data = await obtenerProductos();

        setProductos(data);

    };

    const productosFiltrados = productos.filter(
        producto => producto.categoria === categoria
    );

    return (

        <div className="min-h-screen bg-stone-950 text-white">

            <div className="max-w-7xl mx-auto px-8 py-16">
<div className="relative mb-12">

    <img
        src={portada}
        alt="Tamales El Canalejo"
        className="
        w-full
        h-80
        object-cover
        rounded-3xl
        shadow-2xl
        "
    />

    <div
        className="
        absolute
        inset-0
        bg-black/45
        rounded-3xl
        flex
        flex-col
        justify-center
        items-center
        text-center
        "
    >

        <h1
            className="
            text-5xl
            md:text-6xl
            font-serif font-semibold tracking-wider
            text-amber-100
            "
        >
            Nuestro Menú
        </h1>

        <p
            className="
            mt-4
            text-lg
            md:text-xl
            text-amber-50
            "
        >
            Tradición que se disfruta en cada bocado
        </p>

    </div>

</div>

                <div className="flex justify-center gap-4 mt-12">

                    <button
                        onClick={() => setCategoria("Tamales")}
                        className={`
                        px-6 py-3 rounded-full
                        ${categoria === "Tamales"
                            ? "bg-amber-600"
                            : "bg-zinc-800"}
                        `}
                    >
                        Tamales
                    </button>

                    <button
                        onClick={() => setCategoria("Atoles")}
                        className={`
                        px-6 py-3 rounded-full
                        ${categoria === "Atoles"
                            ? "bg-amber-600"
                            : "bg-zinc-800"}
                        `}
                    >
                        Atoles
                    </button>

                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">

                    {productosFiltrados.map((producto) => (

                        <ProductCard
                            key={producto.id}
                            producto={producto}
                        />

                    ))}

                </div>

            </div>

        </div>

    );

}

export default Menu;