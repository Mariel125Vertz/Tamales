CREATE TABLE pedidos(

    id INT PRIMARY KEY AUTO_INCREMENT,

    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,

    telefono VARCHAR(20) NOT NULL,

    direccion VARCHAR(255) NOT NULL,

    fecha_entrega DATE NOT NULL,

    hora_entrega TIME NOT NULL,

    comentarios TEXT,

    total DECIMAL(10,2) NOT NULL,

    estado ENUM(
        'Pendiente',
        'Preparando',
        'Entregado'
    ) DEFAULT 'Pendiente',

    fecha_registro DATETIME DEFAULT CURRENT_TIMESTAMP

);