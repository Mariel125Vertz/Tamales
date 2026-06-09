import { useState } from "react";

function CheckoutModal({
    abierto,
    cerrar,
    confirmar
}) {

    const [formulario, setFormulario] = useState({
        nombre: "",
        apellido: "",
        telefono: "",
        direccion: "",
        fecha_entrega: "",
        hora_entrega: "",
        comentarios: ""
    });

    const handleChange = (e) => {

        setFormulario({
            ...formulario,
            [e.target.name]: e.target.value
        });

    };

    if (!abierto) return null;

    return (

        <div
            className="
            fixed
            inset-0
            bg-black/60
            z-[100]
            flex
            items-center
            justify-center
            p-5
            "
        >

            <div
                className="
                bg-white
                rounded-3xl
                w-full
                max-w-2xl
                shadow-2xl
                overflow-hidden
                "
            >

                <div
                    className="
                    bg-stone-950
                    text-white
                    p-6
                    "
                >

                    <h2
                        className="
                        text-3xl
                        font-bold
                        text-amber-300
                        "
                    >
                        Finalizar Pedido
                    </h2>

                    <p className="text-stone-300 mt-2">
                        Completa tus datos para continuar
                    </p>

                </div>

                <div className="p-8">

                    <div className="grid md:grid-cols-2 gap-4">

                        <input
                            type="text"
                            name="nombre"
                            placeholder="Nombre"
                            onChange={handleChange}
                            className="border rounded-xl p-3"
                        />

                        <input
                            type="text"
                            name="apellido"
                            placeholder="Apellido"
                            onChange={handleChange}
                            className="border rounded-xl p-3"
                        />

                        <input
                            type="text"
                            name="telefono"
                            placeholder="Teléfono"
                            onChange={handleChange}
                            className="border rounded-xl p-3"
                        />

                        <input
                            type="date"
                            name="fecha_entrega"
                            onChange={handleChange}
                            className="border rounded-xl p-3"
                        />

                        <input
                            type="time"
                            name="hora_entrega"
                            onChange={handleChange}
                            className="border rounded-xl p-3"
                        />

                        <input
                            type="text"
                            name="direccion"
                            placeholder="Dirección"
                            onChange={handleChange}
                            className="border rounded-xl p-3"
                        />

                    </div>

                    <textarea
                        name="comentarios"
                        placeholder="Comentarios"
                        rows="4"
                        onChange={handleChange}
                        className="
                        border
                        rounded-xl
                        p-3
                        w-full
                        mt-4
                        "
                    />

                    <div
                        className="
                        flex
                        justify-end
                        gap-4
                        mt-8
                        "
                    >

                        <button
                            onClick={cerrar}
                            className="
                            px-6
                            py-3
                            rounded-xl
                            border
                            "
                        >
                            Cancelar
                        </button>

                        <button
                            onClick={() => confirmar(formulario)}
                            className="
                            bg-amber-500
                            text-black
                            px-6
                            py-3
                            rounded-xl
                            font-semibold
                            hover:bg-amber-400
                            "
                        >
                            Confirmar Pedido
                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default CheckoutModal;