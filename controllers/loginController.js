const conexion = require('../db/conexion');
const bcrypt = require('bcryptjs');

async function login(usuario, password) {
  try {
    const [rows] = await conexion.query(
      'SELECT * FROM usuarios WHERE usuario = ?',
      [usuario]
    );

    if (rows.length === 0) {
      return { success: false, message: 'Usuario no encontrado' };
    }

    const user = rows[0];

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return { success: false, message: 'Contraseña incorrecta' };
    }

    return {
      success: true,
      rol: user.idRol,
      usuario: user.usuario
    };

  } catch (error) {
    console.error('Error en login:', error);
    return { success: false, message: 'Error interno del servidor' };
  }
}

module.exports = { login };


