const db = require("../config/db");

const login = (req, res) => {

    const { nombre, password } = req.body;

    const sql = `
        SELECT *
        FROM Usuarios
        WHERE nombre = ?
        AND password = ?
    `;

    db.query(sql, [nombre, password], (err, resultado) => {

        if (err) {
            return res.status(500).json({
                mensaje: "Error servidor"
            });
        }

        if (resultado.length === 0) {
            return res.status(401).json({
                mensaje: "Credenciales incorrectas"
            });
        }

        res.json({
            mensaje: "Login correcto",
            usuario: resultado[0]
        });

    });

};

module.exports = {
    login
};