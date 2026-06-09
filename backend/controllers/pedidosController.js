const conexion = require("../config/db");

// =====================
// CREAR PEDIDO
// =====================
const crearPedido = (req, res) => {

    const {
        nombre,
        apellido,
        telefono,
        direccion,
        fecha_entrega,
        hora_entrega,
        comentarios,
        total,
        productos
    } = req.body;

    const sqlPedido = `
        INSERT INTO pedidos(
            nombre,
            apellido,
            telefono,
            direccion,
            fecha_entrega,
            hora_entrega,
            comentarios,
            total
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    conexion.query(sqlPedido,
        [nombre, apellido, telefono, direccion, fecha_entrega, hora_entrega, comentarios, total],
        (error, resultado) => {

            if (error) return res.status(500).json(error);

            const pedidoId = resultado.insertId;

            const detalles = productos.map(p => [
                pedidoId,
                p.id,
                p.cantidad,
                p.precio
            ]);

            const sqlDetalle = `
                INSERT INTO detalle_pedido(
                    pedido_id,
                    producto_id,
                    cantidad,
                    precio
                )
                VALUES ?
            `;

            conexion.query(sqlDetalle, [detalles], (error2) => {
                if (error2) return res.status(500).json(error2);

                res.json({
                    mensaje: "Pedido guardado",
                    pedidoId
                });
            });
        }
    );
};

// =====================
// OBTENER PEDIDOS
// =====================
const obtenerPedidos = (req, res) => {

    const sql = `
        SELECT 
            p.id,
            p.nombre,
            p.apellido,
            p.telefono,
            p.direccion,
            p.fecha_entrega,
            p.hora_entrega,
            p.comentarios,
            p.total,
            p.estado,

            dp.cantidad,
            pr.nombre AS producto_nombre

        FROM pedidos p
        LEFT JOIN detalle_pedido dp ON p.id = dp.pedido_id
        LEFT JOIN productos pr ON pr.id = dp.producto_id
        ORDER BY p.fecha_entrega ASC, p.hora_entrega ASC
    `;

    conexion.query(sql, (error, resultados) => {

        if (error) return res.status(500).json(error);

        const pedidosMap = {};

        resultados.forEach(row => {

            if (!pedidosMap[row.id]) {
                pedidosMap[row.id] = {
                    id: row.id,
                    nombre: row.nombre,
                    apellido: row.apellido,
                    telefono: row.telefono,
                    direccion: row.direccion,
                    fecha_entrega: row.fecha_entrega,
                    hora_entrega: row.hora_entrega,
                    comentarios: row.comentarios,
                    total: row.total,
                    estado: row.estado,
                    productos: []
                };
            }

            if (row.producto_nombre) {
                pedidosMap[row.id].productos.push({
                    nombre: row.producto_nombre,
                    cantidad: row.cantidad
                });
            }
        });

        res.json(Object.values(pedidosMap));
    });
};

// =====================
// ACTUALIZAR PEDIDO
// =====================
const actualizarPedido = (req, res) => {

    const { id } = req.params;
    const { estado } = req.body;

    const sql = `
        UPDATE pedidos
        SET estado = ?
        WHERE id = ?
    `;

    conexion.query(sql, [estado, id], (error) => {

        if (error) return res.status(500).json(error);

        res.json({ mensaje: "Pedido actualizado" });
    });
};

module.exports = {
    crearPedido,
    obtenerPedidos,
    actualizarPedido
};