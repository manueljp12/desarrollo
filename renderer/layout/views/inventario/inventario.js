async function cargarInventario() {
    try {
        const response = await window.api.obtenerInventario();

        if (!response.success) {
            throw new Error(response.message);
        }

        const tabla = document.getElementById('tablaInventario');
        tabla.innerHTML = '';

        if (response.data.length === 0) {
            tabla.innerHTML = `
                <tr>
                    <td colspan="5">No hay productos registrados</td>
                </tr>
            `;
            return;
        }

        response.data.forEach(producto => {
            const fila = document.createElement('tr');
            fila.innerHTML = `
                <td>${producto.idProducto}</td>
                <td>${producto.nombreProducto}</td>
                <td>${producto.nombreCategoria}</td>
                <td>${producto.cantidad}</td>
                <td>${producto.cantidad <= 5 ? '⚠️ Bajo' : '✅ Normal'}</td>
            `;
            tabla.appendChild(fila);
        });

    } catch (error) {
        console.error('Error cargando inventario:', error);
    }
}

cargarInventario();