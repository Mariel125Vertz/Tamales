CREATE TABLE detalle_pedido(

    id INT PRIMARY KEY AUTO_INCREMENT,

    pedido_id INT NOT NULL,

    producto_id INT NOT NULL,

    cantidad INT NOT NULL,

    precio DECIMAL(10,2) NOT NULL,

    FOREIGN KEY (pedido_id)
    REFERENCES pedidos(id)

);