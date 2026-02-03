const conexion = require ('../db/conexion')

async function obtenerInventario() {
   try {
        const [rows] = await conexion.query(`
            SELECT
            p.idProducto,
            p.nombreProducto,
            c.nombreCategoria,
            p.cantidad,
            p.precioFactura,
            p.precioDetal
            FROM productos p INNER JOIN Categoria c ON p.idCategoria = c.idCategoria 
            ORDER BY p.nombreProducto 
        `);
        return{
            success: true,
            data: rows
        };
   } catch (error){
    console.error('Error Inventario:', error);
    return{
        success: false,
        message: 'Error obteniendo inventario'
    };
   }
}

module.exports = {obtenerInventario};