CREATE TABLE Usuarios(
    id INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(100) NOT NULL,
    password VARCHAR(255) NOT NULL,
    rol ENUM('admin','dueno') NOT NULL,
    fecha_registro DATETIME DEFAULT CURRENT_TIMESTAMP
);