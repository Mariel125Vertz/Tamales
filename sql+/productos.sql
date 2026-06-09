CREATE TABLE Productos(

    id INT PRIMARY KEY AUTO_INCREMENT,

    nombre VARCHAR(100) NOT NULL,

    descripcion TEXT,

    precio DECIMAL(10,2) NOT NULL,

    imagen VARCHAR(255),

    categoria_id INT,

    activo BOOLEAN DEFAULT TRUE,

    FOREIGN KEY(categoria_id)
    REFERENCES Categorias(id)

);