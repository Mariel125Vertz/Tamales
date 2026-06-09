import { Link } from "react-router-dom";
import { useContext } from "react";
import { useState } from "react";
import { CartContext } from "../context/CartContext";

function Navbar() {
    const {
        cart,
        abrirCarrito
    } = useContext(CartContext);
    const [mostrarMenu, setMostrarMenu] = useState(false);

    const usuario = JSON.parse(
        localStorage.getItem("usuario")
    );
    return (

        <nav
            className="
            fixed
            top-0
            left-0
            w-full
            z-50
            bg-black/80
            backdrop-blur-md
            border-b
            border-amber-500/20
            "
        >

            <div
                className="
                max-w-7xl
                mx-auto
                px-8
                h-20
                flex
                items-center
                justify-between
                "
            >

                <Link
                    to="/"
                    className="
                    text-2xl
                    font-bold
                    text-amber-200
                    "
                >
                    Tamales El Canalejo
                </Link>

                <div
                    className="
                    flex
                    items-center
                    gap-8
                    "
                >

                    {
    !usuario && (
        <>
            <Link
                to="/"
                className="text-white hover:text-amber-300 transition"
            >
                Home
            </Link>

            <Link
                to="/menu"
                className="text-white hover:text-amber-300 transition"
            >
                Menú
            </Link>
             <button
                        onClick={abrirCarrito}
                        className="
    text-white
    hover:text-amber-300
    transition
    flex
    items-center
    gap-2
    "
                    >

                        🛒

                        <span
                            className="
        bg-amber-500
        text-black
        text-xs
        font-bold
        px-2
        py-1
        rounded-full
        "
                        >
                            {cart.length}
                        </span>

                    </button>
        </>
    )
}

                   

                    {
                        usuario ? (

                            <div className="relative">

                                <button
                                    onClick={() => setMostrarMenu(!mostrarMenu)}
                                    className="
                border
                border-amber-400
                text-amber-200
                px-4
                py-2
                rounded-full
                hover:bg-amber-500
                hover:text-black
                transition
                "
                                >
                                    👤 {usuario.nombre}
                                </button>

                                {
                                    mostrarMenu && (

                                        <div
                                            className="
                        absolute
                        right-0
                        mt-2
                        w-52
                        bg-stone-900
                        rounded-2xl
                        border
                        border-amber-500/20
                        overflow-hidden
                        shadow-xl
                        "
                                        >

                                            {
                                                usuario.rol === "dueno" && (

                                                    <Link
                                                        to="/dueno"
                                                        className="
                                    block
                                    px-4
                                    py-3
                                    text-white
                                    hover:bg-stone-800
                                    "
                                                    >
                                                         Panel Dueño
                                                    </Link>

                                                )
                                            }

                                            {
                                                usuario.rol === "admin" && (

                                                    <Link
                                                        to="/admin"
                                                        className="
                                    block
                                    px-4
                                    py-3
                                    text-white
                                    hover:bg-stone-800
                                    "
                                                    >
                                                        ⚙️ Panel Admin
                                                    </Link>

                                                )
                                            }

                                            <button
                                                onClick={() => {

                                                    localStorage.removeItem("usuario");

                                                    window.location.href = "/";

                                                }}
                                                className="
                            w-full
                            text-left
                            px-4
                            py-3
                            text-red-400
                            hover:bg-red-500
                            hover:text-white
                            "
                                            >
                                                🚪 Cerrar sesión
                                            </button>

                                        </div>

                                    )
                                }

                            </div>

                        ) : (

                            <Link
                                to="/login"
                                className="
            border
            border-amber-400
            text-amber-200
            px-4
            py-2
            rounded-full
            hover:bg-amber-500
            hover:text-black
            transition
            "
                            >
                                Acceder
                            </Link>

                        )
                    }

                </div>

            </div>

        </nav>

    );

}

export default Navbar;