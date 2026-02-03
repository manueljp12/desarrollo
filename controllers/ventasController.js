const conexion =  require('../db/conexion')

async function guardarVenta(data, idUsuario) {
    const {observacion, productos} = data;

    const conn = await conexion.getConnection();
    try{
        await conn.beginTransaction();

        //Calcular total
        let total = 0;
        productos.forEach(p => {
            total += p.subtotal;
        });

        const [venta] = await conn.query(
            `INSERT INTO ventas (fechaVenta, idUsuario, total, observacion) 
            VALUES (NOW(), ?, ?, ?)`, 
            [idUsuario, total, observacion]
        );

        const idVenta = venta.insertId;
        
        
        //Insertar detalle + actualizar stock

        for(const p of productos) {
            const[[producto]] = await conn.query(
                'SELECT cantidad FROM productos WHERE idProducto = ?',
                [p.idProducto]
            );

            if (!producto || producto.cantidad < p.cantidad) {
                throw new Error(`Stock insuficiente pra el producto ID ${p.idProducto}`)
            }

            await conn.query(
                `INSERT INTO venta_detalle 
                (idVenta, idProducto, cantidadVendida, precioUnitario, subtotal)
                VALUES (?, ?, ?, ?, ?)`,
                [idVenta, p.idProducto, p.cantidad, p.precio, p.subtotal]
            );
            await conn.query(
                `UPDATE productos 
                SET cantidad = cantidad - ?
                WHERE idProducto = ?`,
                [p.cantidad, p.idProducto]
            );
        }

        await conn.commit();
        return{success: true};
    } catch(error){
        await conn.rollback();
        console.error('Error venta:', error);
        return{
            success: false,
            message: error.message || 'Error guardando venta'
        };
    }finally{
        conn.release();
    }
}

async function buscarProductosVentas(texto) {
    try {
        

        const [rows] = await conexion.query(
            `SELECT 
                idProducto,
                nombreProducto,
                precioDetal AS precio
             FROM productos
             WHERE nombreProducto LIKE ?
             LIMIT 10`,
            [`%${texto}%`]
        );

        return {
            success: true,
            data: rows
        };

    } catch (error) {
        console.error('Error buscando productos:', error);
        return {
            success: false,
            message: 'Error al buscar productos'
        };
    }
}

module.exports = {guardarVenta, buscarProductosVentas};