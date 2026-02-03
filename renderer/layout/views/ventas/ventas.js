function initventas(){
    let productoSeleccionado = null;
    let ProductosVenta = [];

    //Seleccionar producto
    function SeleccionarProducto(producto){
        console.log(producto);
        productoSeleccionado = producto;
        document.getElementById('buscarProducto').value = producto.nombreProducto;
        document.getElementById('precio').value = producto.precio;
        document.getElementById('listaProductos').innerHTML = '';
    }


    // Agregar producto a la tabla
    document.getElementById('btnAgregarVenta').addEventListener('click', () => {
        const cantidad = parseInt(document.getElementById('cantidad').value);
        const precio = parseFloat(document.getElementById('precio').value);

        if(!productoSeleccionado || cantidad <= 0){
            alert('Datos inválidos');
            return;
        }

        const subtotal = cantidad * precio;

        ProductosVenta.push({
            idProducto: productoSeleccionado.idProducto,
            nombreProducto: productoSeleccionado.nombreProducto,
            cantidad,
            precio,
            subtotal
        });

        renderTabla();
        limpiarCamposProducto();
    });


    //Renderizar tabla
    function renderTabla(){
        const tabla = document.getElementById('tablaVentas');
        tabla.innerHTML = '';

        let total = 0;

        ProductosVenta.forEach((p, index) => {
            total += p.subtotal;

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${p.nombreProducto}</td>
                <td>${p.cantidad}</td>
                <td>${p.precio.toFixed(2)}</td>
                <td>${p.subtotal.toFixed(2)}</td>
                <td>
                    <button onClick='eliminarProducto(${index})'>❌</button>
                </td>
                `;
                tabla.appendChild(tr);

        });
        document.getElementById('totalVenta').textContent = total.toFixed(2);
    }

    //limpiar inputs del producto
    function limpiarCamposProducto(){
        productoSeleccionado = null;
        document.getElementById('buscarProducto').value = '';
        document.getElementById('cantidad').value = '';
        document.getElementById('precio').value = '';
    }

    //Buscador de productos

    const inputBuscar = document.getElementById('buscarProducto');
    const lista = document.getElementById('listaProductos');

    inputBuscar.addEventListener('input', async() => {
        const texto = inputBuscar.value.trim();

        if(texto.length < 2) {
            lista.innerHTML= '';
            return;
        }

        const response = await window.api.buscarProductosVentas(texto);
        if(!response.success) return;

        lista.innerHTML = '';

        response.data.forEach(producto => {
            const li = document.createElement('li');
            li.textContent = producto.nombreProducto;
            li.style.cursor = 'pointer';

            li.addEventListener('click', ()=> SeleccionarProducto(producto));
            lista.appendChild(li);
        });
    });

    function eliminarProducto(index){
        ProductosVenta.splice(index, 1);
        renderTabla();
    }


    const btnVenta = document.getElementById('btnGuardarVentas')

    btnVenta.addEventListener('click', async () => {
        if(ProductosVenta.length === 0){
            alert('No hay productos en la venta');
            return;
        }

        const observacion = document.getElementById('observacion').value;

        const data = {
            observacion,
            productos: ProductosVenta
        };

        try {
            const response = await window.api.guardarVenta(data);

            if(response.success){
                alert('Venta realizado correctamente');
                productoVentas = [];
                renderTabla();
                document.getElementById('observacion').value = '';
                document.getElementById('totalVenta').textContent = '0.00';
            } else{
                alert('❌ Error: ' + response.message);
            }
        } catch (error){
            console.error(error);
            alert('❌ Error al guardar la venta');
        }
    });
}