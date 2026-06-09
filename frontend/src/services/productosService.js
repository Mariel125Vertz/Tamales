export const obtenerProductos = async () => {

    const respuesta = await fetch(
        "http://localhost:5000/api/productos"
    );

    return await respuesta.json();

};
export const agregarProducto = async (
    producto
) => {

    await fetch(
        "http://localhost:5000/api/productos",
        {
            method: "POST",
            headers: {
                "Content-Type":
                    "application/json"
            },
            body: JSON.stringify(
                producto
            )
        }
    );

};

export const editarProducto = async (
    id,
    producto
) => {

    await fetch(
        `http://localhost:5000/api/productos/${id}`,
        {
            method: "PUT",
            headers: {
                "Content-Type":
                    "application/json"
            },
            body: JSON.stringify(
                producto
            )
        }
    );

};