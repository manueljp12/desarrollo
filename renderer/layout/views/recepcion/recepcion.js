let productoSeleccionado = null;
let productosRecepcion = [];

function seleccionarProducto(producto) {
    productoSeleccionado = producto;
    document.getElementById('buscarProducto').value = producto.nombreProducto;
    document.getElementById('listaProductos').innerHTML = '';
}

document.getElementById('btnAgregar').addEventListener('click', () => {
    const cantidad = parseInt(document.getElementById('cantidad').value);
    const precioFactura = parseFloat(document.getElementById('precioFactura').value);

    if (!productoSeleccionado || cantidad <=0 || precioFactura <= 0){
        alert('Datos inválidos');
        return;
    }

    productosRecepcion.push({
        idProducto: productoSeleccionado.idProducto,
        nombreProducto: productoSeleccionado.nombreProducto,
        cantidad,
        precioFactura
    });

    renderTabla();
    LimpiarCampos();
});

function renderTabla(){
    const tabla = document.getElementById('tablaRecepcion');
    tabla.innerHTML = '';

    productosRecepcion.forEach((p, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
        <td>${p.nombreProducto}</td>
        <td>${p.cantidad}</td>
        <td>${p.precioFactura.toFixed(2)}</td>
        <td><button onClick="eliminar(${index})">❌</button></td>
        `;
        tabla.appendChild(tr);
    }); 
}

function eliminar(index) {
    productosRecepcion.splice(index, 1);
    renderTabla();
}

function LimpiarCampos(){
    productoSeleccionado = null;
    document.getElementById('buscarProducto').value='';
    document.getElementById('cantidad').value='';
    document.getElementById('precioFactura').value='';
    document.getElementById('observacion').value='';
}

document.getElementById('btnGuardar')
  .addEventListener('click', async () => {

  if (productosRecepcion.length === 0) {
    alert('Agrega al menos un producto');
    return;
  }

  const observacion =
    document.getElementById('observacion').value;

  const response = await window.api.guardarRecepcion({
    observacion,
    productos: productosRecepcion
  });

  if (response.success) {
    alert('Recepción guardada correctamente');
    productosRecepcion = [];
    renderTabla();
    LimpiarCampos();
  } else {
    alert(response.message);
  }
});

const inputBuscar = document.getElementById('buscarProducto');
const lista = document.getElementById('listaProductos');

inputBuscar.addEventListener('input', async () => {
  const texto = inputBuscar.value.trim();

  if (texto.length < 2) {
    lista.innerHTML = '';
    return;
  }

  const response = await window.api.buscarProductos(texto);

  if (!response.success) return;

  lista.innerHTML = '';

  response.data.forEach(producto => {
    const li = document.createElement('li');
    li.textContent = producto.nombreProducto;
    li.style.cursor = 'pointer';

    li.addEventListener('click', () => seleccionarProducto(producto));

    lista.appendChild(li);
  });
});
