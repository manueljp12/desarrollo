const conexion = require('../db/conexion');

async function guardarRecepcion(data, idUsuario) {
  const { observacion, productos } = data;

  const conn = await conexion.getConnection();

  try {
    await conn.beginTransaction();

    // 1️⃣ insertar recepción
    const [recepcion] = await conn.query(
      `INSERT INTO recepcion (fechaRecepcion, idUsuario, observacion)
       VALUES (NOW(), ?, ?)`,
      [idUsuario, observacion]
    );

    const idRecepcion = recepcion.insertId;

    // 2️⃣ insertar detalle + actualizar stock
    for (const p of productos) {
      await conn.query(
        `INSERT INTO recepcion_detalle 
         (idRecepcion, idProducto, cantidad, precioFactura)
         VALUES (?, ?, ?, ?)`,
        [idRecepcion, p.idProducto, p.cantidad, p.precioFactura]
      );

      await conn.query(
        `UPDATE productos
         SET cantidad = cantidad + ?,
             precioFactura = ?
         WHERE idProducto = ?`,
        [p.cantidad, p.precioFactura, p.idProducto]
      );
    }

    await conn.commit();

    return { success: true };

  } catch (error) {
    await conn.rollback();
    console.error('Error recepción:', error);
    return { success: false, message: 'Error guardando recepción' };

  } finally {
    conn.release();
  }
}

async function buscarProductos(texto) {
  try {
    const [rows] = await conexion.query(
      `
      SELECT idProducto, nombreProducto
      FROM productos
      WHERE nombreProducto LIKE ?
      LIMIT 10
      `,
      [`%${texto}%`]
    );

    return { success: true, data: rows };
  } catch (error) {
    console.error('Error buscando productos:', error);
    return { success: false, message: 'Error buscando productos' };
  }
}


module.exports = { guardarRecepcion, buscarProductos };
