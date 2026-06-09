const express = require("express");
const upload = require("../middlewares/upload");

const router = express.Router();

const {
  obtenerProductos,
  agregarProducto,
  editarProducto,
  eliminarProducto
} = require("../controllers/productosController");

// GET
router.get("/", obtenerProductos);

// POST
router.post("/", upload.single("imagen"), agregarProducto);

// PUT
router.put("/:id", upload.single("imagen"), editarProducto);

// DELETE
router.delete("/:id", eliminarProducto);

module.exports = router;