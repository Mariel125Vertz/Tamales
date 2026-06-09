const express = require("express");

const router = express.Router();

const {
    crearPedido,
    obtenerPedidos,
    actualizarPedido   // 🔥 TE FALTABA ESTO
} = require("../controllers/pedidosController");

router.post("/", crearPedido);

router.get("/", obtenerPedidos);

router.put("/:id", actualizarPedido);

module.exports = router;