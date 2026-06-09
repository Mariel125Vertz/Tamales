const db = require("../config/db");

const obtenerProductos = (req, res) => {

    const sql = `
        SELECT
            p.id,
            p.nombre,
            p.descripcion,
            p.precio,
            p.imagen,
            c.nombre AS categoria
        FROM Productos p
        INNER JOIN Categorias c
        ON p.categoria_id = c.id
        WHERE p.activo = true
    `;

    db.query(sql, (err, resultados) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(resultados);

    });

};
const agregarProducto = (req, res) => {

  const {
    nombre,
    descripcion,
    precio,
    categoria_id
  } = req.body;

  const imagen = req.file ? req.file.filename : null;

  if (!imagen) {
    return res.status(400).json({
      mensaje: "Falta imagen"
    });
  }

  const sql = `
    INSERT INTO Productos
    (nombre, descripcion, precio, imagen, categoria_id, activo)
    VALUES (?, ?, ?, ?, ?, true)
  `;

  db.query(sql,
    [nombre, descripcion, precio, imagen, categoria_id],
    (err) => {

      if (err) {
        console.log(err);
        return res.status(500).json(err);
      }

      res.json({ mensaje: "Producto agregado" });

    }
  );
};
const editarProducto = (req, res) => {

  const {
    nombre,
    descripcion,
    precio,
    categoria_id
  } = req.body;

  const imagen = req.file
    ? req.file.filename
    : req.body.imagen;

  const sql = `
    UPDATE Productos
    SET nombre=?, descripcion=?, precio=?, imagen=?, categoria_id=?
    WHERE id=?
  `;

  db.query(sql,
    [
      nombre,
      descripcion,
      precio,
      imagen,
      categoria_id,
      req.params.id
    ],
    (err) => {

      if (err) {
        console.log(err);
        return res.status(500).json(err);
      }

      res.json({ mensaje: "Producto actualizado" });

    }
  );
};
const eliminarProducto = (req, res) => {

  const sql = `
    DELETE FROM Productos
    WHERE id = ?
  `;

  db.query(
    sql,
    [req.params.id],
    (err) => {

      if (err) {
        console.log(err);
        return res.status(500).json(err);
      }

      res.json({
        mensaje: "Producto eliminado"
      });

    }
  );

};

module.exports = {
    obtenerProductos,
    agregarProducto,
    editarProducto,
    eliminarProducto
};