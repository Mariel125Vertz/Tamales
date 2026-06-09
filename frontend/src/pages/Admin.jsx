import { useEffect, useState } from "react";
import portada from "../assets/portada.jpg";

import Navbar from "../components/Navbar";

import {
  obtenerProductos
} from "../services/productosService";

function Admin() {

  const [productos, setProductos] =
    useState([]);

  const [mostrarModal, setMostrarModal] =
    useState(false);

  const [productoEditar, setProductoEditar] =
    useState(null);

  const [categoria, setCategoria] =
    useState("Tamales");

  const [esNuevo, setEsNuevo] =
    useState(false);

  const [formulario, setFormulario] =
    useState({
      nombre: "",
      descripcion: "",
      precio: "",
      imagen: "",
      categoria_id: 1
    });

  useEffect(() => {

    cargarProductos();

  }, []);

  const cargarProductos =
    async () => {

      try {

        const data =
          await obtenerProductos();

        console.log(data);

        setProductos(data);

      } catch (error) {

        console.error(
          "Error al cargar productos:",
          error
        );

      }

    };

  const productosFiltrados =
    productos.filter(
      producto =>
        producto.categoria === categoria
    );
    const guardarProducto = async () => {
  try {

    const formData = new FormData();

    formData.append("nombre", formulario.nombre);
    formData.append("descripcion", formulario.descripcion);
    formData.append("precio", formulario.precio);
    formData.append("categoria_id", formulario.categoria_id);

    // imagen solo si existe
    if (formulario.imagen instanceof File) {
      formData.append("imagen", formulario.imagen);
    }

    let url = "http://localhost:5000/api/productos";
    let method = "POST";

    // si estás editando
    if (!esNuevo && productoEditar) {
      url = `http://localhost:5000/api/productos/${productoEditar.id}`;
      method = "PUT";
    }

    const response = await fetch(url, {
      method,
      body: formData
    });

   const data = await response.json();

await cargarProductos();


    setMostrarModal(false);
    setProductoEditar(null);

  } catch (error) {
    console.error("Error al guardar:", error);
  }
};

  return (

    <>
      <Navbar />


      <div
        className="
                min-h-screen
                bg-stone-100
                pt-28
                px-8
                "
      >

        <div
          className="
                    max-w-7xl
                    mx-auto
                    "
        >

          <div className="mb-10">

  <div className="relative">

    <img
      src={portada}
      alt=""
      className="
      w-full
      h-72
      object-cover
      rounded-3xl
      shadow-2xl
      "
    />

    <div
      className="
      absolute
      inset-0
      bg-black/50
      rounded-3xl
      flex
      flex-col
      justify-center
      items-center
      "
    >

      <h1
        className="
        text-5xl
        font-serif
        text-amber-100
        "
      >
        Panel Administrador
      </h1>

      <p className="text-amber-50 mt-3">
        Gestiona tu catálogo
      </p>

    </div>

  </div>

  <div className="flex justify-end mt-6">

    <button
      onClick={() => {

        setEsNuevo(true);

        setFormulario({
          nombre: "",
          descripcion: "",
          precio: "",
          imagen: "",
          categoria_id: 1
        });

        setMostrarModal(true);

      }}
      className="
      bg-green-600
      hover:bg-green-700
      text-white
      px-6
      py-3
      rounded-2xl
      shadow-lg
      "
    >
      + Agregar Producto
    </button>
    

  </div>
  <div className="flex justify-center gap-4 mb-8">

  <button
    onClick={() =>
      setCategoria("Tamales")
    }
    className={`
      px-6
      py-3
      rounded-full
      transition
      ${
        categoria === "Tamales"
          ? "bg-amber-600 text-white"
          : "bg-white"
      }
    `}
  >
    Tamales
  </button>

  <button
    onClick={() =>
      setCategoria("Atoles")
    }
    className={`
      px-6
      py-3
      rounded-full
      transition
      ${
        categoria === "Atoles"
          ? "bg-amber-600 text-white"
          : "bg-white"
      }
    `}
  >
    Atoles
  </button>

</div>

</div>
            

          <div
            className="
                        grid
                        md:grid-cols-2
                        lg:grid-cols-4
                        gap-6
                        "
          >

            {
              productosFiltrados.map(
                producto => (

                  <div
                    key={
                      producto.id
                    }
                    className="
                                    bg-white
                                    rounded-3xl
                                    shadow-lg
                                    overflow-hidden
                                    "
                  >

                    <img
                      src={`http://localhost:5000/uploads/${producto.imagen}`}
                      alt={producto.nombre}
                      className="
    h-52
    w-full
    object-cover
    "
                    />

                    <div
                      className="p-5"
                    >

                      <h3
                        className="
                                            font-bold
                                            "
                      >
                        {
                          producto.nombre
                        }
                      </h3>

                      <p>
                        {
                          producto.categoria
                        }
                      </p>

                      <p
                        className="
                                            text-amber-600
                                            font-bold
                                            "
                      >
                        $
                        {
                          producto.precio
                        }
                      </p>

                      <button
                       onClick={() => {

  setEsNuevo(false);

  setProductoEditar(producto);

  setFormulario({

    nombre:
      producto.nombre,

    descripcion:
      producto.descripcion,

    precio:
      producto.precio,

    imagen:
      producto.imagen,

    categoria_id:
      producto.categoria ===
      "Tamales"
        ? 1
        : 2

  });

  setMostrarModal(true);

}}
                        className="
    mt-4
    bg-amber-500
    text-white
    px-4
    py-2
    rounded-xl
    w-full
    "
                      >
                        Editar
                      </button>
                      <button
  onClick={async () => {

    const confirmar = window.confirm(
      `¿Deseas eliminar "${producto.nombre}"?`
    );

    if (!confirmar) return;

    try {

      await fetch(
        `http://localhost:5000/api/productos/${producto.id}`,
        {
          method: "DELETE"
        }
      );

      await cargarProductos();

      alert("Producto eliminado");

    } catch (error) {

      console.error(error);

      alert("Error al eliminar");

    }

  }}

  className="
  w-full
  flex
  justify-center
  items-center
  text-red-500
  hover:text-red-700
  text-xl
  transition
"
>
  🗑️ ELIMINAR 
</button>

                    </div>

                  </div>

                ))
            }

          </div>

        </div>

      </div>
      {
        mostrarModal && (

          <div
            className="
            fixed
            inset-0
            bg-black/50
            flex
            items-center
            justify-center
            z-50
            "
          >

            <div
              className="
                bg-white
                rounded-3xl
                p-6
                w-[500px]
                "
            >

              <h2
  className="
  text-2xl
  font-bold
  mb-2
  "
>
  {esNuevo
    ? "Agregar Producto"
    : "Editar Producto"}
</h2>

<p
  className="
  text-gray-500
  mb-5
  "
>
  {esNuevo
    ? "Completa los datos del nuevo producto"
    : `Editando: ${productoEditar?.nombre}`}
</p>

              
<input
  value={formulario.nombre}
  onChange={(e) =>
    setFormulario({
      ...formulario,
      nombre: e.target.value
    })
  }
  placeholder="Nombre del producto"
  className="border p-3 rounded-xl w-full mb-3"
/>

<textarea
  value={formulario.descripcion}
  onChange={(e) =>
    setFormulario({
      ...formulario,
      descripcion: e.target.value
    })
  }
  placeholder="Descripción del producto"
  className="border p-3 rounded-xl w-full mb-3"
/>

<input
  value={formulario.precio}
  onChange={(e) =>
    setFormulario({
      ...formulario,
      precio: e.target.value
    })
  }
  placeholder="Precio"
  className="border p-3 rounded-xl w-full mb-3"
/>

<input
  type="file"
  accept="image/*"
  onChange={(e) =>
    setFormulario({
      ...formulario,
      imagen: e.target.files[0]
    })
  }
  className="border p-3 rounded-xl w-full mb-3"
/>

<select
  value={formulario.categoria_id}
  onChange={(e) =>
    setFormulario({
      ...formulario,
      categoria_id: Number(e.target.value)
    })
  }
  className="border p-3 rounded-xl w-full mb-4"
>
  <option value={1}>Tamales</option>
  <option value={2}>Atoles</option>
</select>
<button
  onClick={guardarProducto}
  className="
  bg-green-600
  text-white
  px-4
  py-2
  rounded-xl
  mr-3
  "
>
  Guardar
</button>

              <button
                onClick={() =>
                  setMostrarModal(false)
                }
                className="
                    bg-red-500
                    text-white
                    px-4
                    py-2
                    rounded-xl
                    "
              >
                Cerrar
              </button>

            </div>

          </div>

        )
      }

    </>



  );

}

export default Admin;