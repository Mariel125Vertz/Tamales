import Navbar from "../components/Navbar";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "react-calendar/dist/Calendar.css";
import "../styles/calendario.css";
import { useEffect, useState } from "react";

function Dueno() {
  const [mostrarModal, setMostrarModal] =
    useState(false);

  const [pedidosDia, setPedidosDia] =
    useState([]);
  const [pedidos, setPedidos] = useState([]);
  const [estadoTemp, setEstadoTemp] = useState({});

  const [fechaSeleccionada, setFechaSeleccionada] =
    useState(new Date());

  const obtenerPedidos = async () => {

    try {

      const respuesta = await fetch(
        "http://localhost:5000/api/pedidos"
      );

      const data = await respuesta.json();

      setPedidos(data);

    } catch (error) {

      console.log(error);

    }

  };


  const hoy = new Date();

  const inicioSemana = new Date(hoy);
  const pedidosHoy = pedidos.filter(p => {

    const hoyTexto =
      new Date().toISOString().split("T")[0];

    return (
      p.fecha_entrega?.split("T")[0] === hoyTexto
    );

  });

  const dia = hoy.getDay();

  const diferencia =
    dia === 0 ? -6 : 1 - dia;

  inicioSemana.setDate(
    hoy.getDate() + diferencia
  );

  inicioSemana.setHours(0, 0, 0, 0);


  const finSemana = new Date(inicioSemana);

  finSemana.setDate(
    inicioSemana.getDate() + 6
  );

  finSemana.setHours(
    23,
    59,
    59,
    999
  );

  const pedidosSemana = pedidos.filter(p => {

    const fechaPedido =
      new Date(p.fecha_entrega);

    return (
      fechaPedido >= inicioSemana &&
      fechaPedido <= finSemana
    );

  });

  useEffect(() => {
    obtenerPedidos();

    const interval = setInterval(() => {
      obtenerPedidos();
    }, 5000);

    return () => clearInterval(interval);
  }, []);


  const ventasTotales = pedidos.reduce(

    (acc, p) => acc + Number(p.total),

    0

  );

  const pendientes = pedidos.filter(
    p => p.estado !== "Confirmado"
  );

  const pedidosFechaSeleccionada = pedidos.filter(p => {

    const fechaCalendario =
      fechaSeleccionada.toISOString().split("T")[0];

    return (
      p.fecha_entrega?.split("T")[0] === fechaCalendario
    );

  });

  const actualizarEstado = async (id, nuevoEstado) => {
    try {
      await fetch(`http://localhost:5000/api/pedidos/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ estado: nuevoEstado }),
      });

      // 🔥 recarga desde DB (seguro y limpio)
      obtenerPedidos();

    } catch (error) {
      console.log(error);
    }
  };
  const pedidosAgrupados = Object.values(
  pedidos.reduce((acc, item) => {

    if (!acc[item.id]) {
      acc[item.id] = {
        ...item,
        productos: []
      };
    }

    acc[item.id].productos.push({
      nombre: item.producto_nombre,
      cantidad: item.cantidad
    });

    return acc;
  }, {})
);



const pedidosSemanaAgrupados = Object.values(
  pedidosSemana.reduce((acc, item) => {

    if (!acc[item.id]) {
      acc[item.id] = {
        ...item,
        productos: []
      };
    }

    acc[item.id].productos.push({
      nombre: item.producto_nombre,
      cantidad: item.cantidad
    });

    return acc;
  }, {})
);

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

        <div className="max-w-7xl mx-auto">

          <div className="mb-10">

            <h1
              className="
                            text-5xl
                            font-bold
                            text-stone-800
                            "
            >
              Bienvenido de nuevo
            </h1>

            <p
              className="
                            text-stone-500
                            mt-2
                            "
            >
              Pedidos y entregas
            </p>

          </div>

          <div
            className="
                        grid
                        md:grid-cols-4
                        gap-6
                        mb-10
                        "
          >
            <div
              className="
    bg-white
    rounded-3xl
    p-5
    shadow-lg
    "
            >
              <p className="text-stone-400">
                Pedidos Hoy
              </p>

              <h2 className="text-3xl font-bold text-amber-600 mt-2">
                {pedidosHoy.length}
              </h2>
            </div>

            <div
              className="
    bg-white
    rounded-3xl
    p-5
    shadow-lg
    "
            >
              <p className="text-stone-400">
                Ventas Totales
              </p>

              <h2 className="text-3xl font-bold text-green-600 mt-2">
                ${ventasTotales.toFixed(2)}
              </h2>
            </div>

            <div
              className="
    bg-white
    rounded-3xl
    p-5
    shadow-lg
    "
            >
              <p className="text-stone-400">
                Pendientes
              </p>

              <h2 className="text-3xl font-bold text-red-500 mt-2">
                {pendientes.length}
              </h2>
            </div>

            <div
              className="
                            bg-white
                            rounded-3xl
                            p-6
                            shadow-lg
                            "
            >
              <p className="text-stone-400">
                Pedidos Totales
              </p>

              <h2
                className="
    text-3xl
    font-bold
    mt-2
    "
              >
                {pedidos.length}
              </h2>
            </div>





          </div>

          <div
            className="
                        grid
                        lg:grid-cols-3
                        gap-8
                        "
          >

            <div
              className="
                            bg-white
                            rounded-3xl
                            shadow-lg
                            p-6
                            "
            >

              <h2
                className="
                                text-2xl
                                font-bold
                                mb-5
                                "
              >
                Próximos pedidos
              </h2>

              <div className="space-y-4">

                {
                  pedidosSemanaAgrupados
                    .sort(
                      (a, b) =>
                        new Date(
                          `${a.fecha_entrega} ${a.hora_entrega}`
                        ) -
                        new Date(
                          `${b.fecha_entrega} ${b.hora_entrega}`
                        )
                    )
                    .map(pedido => (

                      <div
                        key={pedido.id}
                        className="
    border
    rounded-xl
    p-4
    mb-3
  "
                      >
                        <h3 className="font-bold">
                          Pedido #{pedido.id}
                        </h3>

                        <p>
                          {pedido.nombre} {pedido.apellido}
                        </p>

      
                        <span
                          className={`
    mt-2
    inline-block
    px-3
    py-1
    rounded-full
    text-white
    text-sm
    font-semibold
    ${pedido.estado === "Confirmado"
                              ? "bg-green-500"
                              : pedido.estado === "Proceso"
                                ? "bg-orange-500"
                                : "bg-red-500"
                            }
  `}
                        >
                          {pedido.estado}
                        </span>

                      </div>

                    ))
                }



              </div>

            </div>

            <div
              className="
                            lg:col-span-2
                            bg-white
                            rounded-3xl
                            shadow-lg
                            p-6
                            "
            >


              <div
                className="
    h-[500px]
    w-full
    flex
    justify-center
    items-start
    overflow-hidden
  "
              >
                <div >
                  <Calendar
                    onClickDay={(fecha) => {

                      const fechaTexto = fecha.toISOString().split("T")[0];

                      const encontrados = pedidos.filter(
                        p => p.fecha_entrega?.split("T")[0] === fechaTexto
                      );

                      setPedidosDia(encontrados);

                      setEstadoTemp(
                        Object.fromEntries(
                          encontrados.map(p => [p.id, p.estado])
                        )
                      );

                      if (encontrados.length > 0) {
                        setMostrarModal(true);
                      }

                    }}
                    tileContent={({ date, view }) => {

                      if (view !== "month") return null;

                      const fecha =
                        date.toISOString().split("T")[0];

                      const pedidosDelDia = pedidos.filter(
                        p =>
                          p.fecha_entrega?.split("T")[0] === fecha
                      );

                      if (pedidosDelDia.length === 0)
                        return null;

                      return (

                        <div
                          className="
            flex
            justify-center
            gap-1
            mt-1
            "
                        >

                          {
                            pedidosDelDia.some(p => p.estado === "Confirmado") && (
                              <div className="w-2 h-2 rounded-full bg-green-500" />
                            )
                          }

                          {
                            pedidosDelDia.some(p => p.estado === "Proceso") && (
                              <div className="w-2 h-2 rounded-full bg-orange-500" />
                            )
                          }

                          {
                            pedidosDelDia.some(p => p.estado === "Cancelado") && (
                              <div className="w-2 h-2 rounded-full bg-red-500" />
                            )
                          }

                        </div>

                      );

                    }}

                    value={fechaSeleccionada}
                    onChange={setFechaSeleccionada}

                  />
                  {
                    mostrarModal && (

                    <div
  className="
    fixed inset-0 bg-black/50 z-[9999]
    flex items-center justify-center
  "
  onClick={() => setMostrarModal(false)}
>
<div
  className="bg-white rounded-3xl p-6 w-[600px] max-h-[80vh] overflow-y-auto"
  onClick={(e) => e.stopPropagation()}
>

                          <h2 className="text-2xl font-bold mb-5">
                            Pedidos del día
                          </h2>

                          {pedidosDia.map(pedido => (


                            <div

                              key={pedido.id}
                              className="
    border
    rounded-xl
    p-4
    mb-3
  "
                            >
                              <h3 className="font-bold">
                                Pedido #{pedido.id}
                              </h3>

                              <p>
                                {pedido.nombre} {pedido.apellido}
                              </p>

                              <p>
                                {pedido.hora_entrega}
                              </p>

                              <p>
                                ${pedido.total}
                              </p>
                              <div className="mt-2 text-sm text-stone-700">
  <p className="font-semibold mb-1">Productos:</p>

  {pedido.productos?.map((prod, i) => (
    <p key={i}>
      • {prod.nombre} x{prod.cantidad}
    </p>
  ))}

  {/* 🔥 TOTAL DE PRODUCTOS */}
  <p className="mt-2 font-bold text-stone-800">
    Total de productos:{" "}
    {pedido.productos?.reduce((acc, p) => acc + Number(p.cantidad), 0)}
  </p>
</div>
                              <span
                                className={`
    mt-2
    inline-block
    px-3
    py-1
    rounded-full
    text-white
    text-sm
    font-semibold
    ${pedido.estado === "Confirmado"
                                    ? "bg-green-500"
                                    : pedido.estado === "Proceso"
                                      ? "bg-orange-500"
                                      : "bg-red-500"
                                  }
  `}
                              >
                                {pedido.estado}
                              </span>
                              <select
                                value={estadoTemp[pedido.id] || pedido.estado}
                                onChange={(e) =>
                                  setEstadoTemp(prev => ({
                                    ...prev,
                                    [pedido.id]: e.target.value
                                  }))
                                }
                                className="
    mt-2
    border
    rounded-lg
    p-2
    w-full
  "
                              >
                                <option value="Confirmado">Confirmado</option>
                                <option value="Proceso">Proceso</option>
                                <option value="Cancelado">Cancelado</option>
                              </select>
                            </div>

                          ))}

                          <button
                            onClick={async () => {
                              try {
                                await Promise.all(
                                  pedidosDia.map(p =>
                                    fetch(`http://localhost:5000/api/pedidos/${p.id}`, {
                                      method: "PUT",
                                      headers: { "Content-Type": "application/json" },
                                      body: JSON.stringify({
                                        estado: estadoTemp[p.id] || p.estado
                                      }),
                                    })
                                  )
                                );

                                await obtenerPedidos();
                                setMostrarModal(false);
                              } catch (error) {
                                console.log(error);
                              }
                            }}
                            className="mt-3 w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-xl transition"
                          >
                            Guardar cambios
                          </button>

                        </div>

                      </div>

                    )
                  }



                </div>
              </div>

            </div>

          </div>

        </div>

      </div>

    </>

  );

}

export default Dueno;