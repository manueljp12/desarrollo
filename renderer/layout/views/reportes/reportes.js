// ELEMENTOS
const categoriaReporte = document.getElementById('categoriaReporte');
const tipoReporte = document.getElementById('tipoReporte');
const btnGenerar = document.getElementById('btnGenerarReporte');
const tbody = document.querySelector('.tabla-resultados tbody');
const thead = document.querySelector('.tabla-resultados thead');

// ===============================
// 1️⃣ TIPOS DE REPORTES POR CATEGORÍA
// ===============================
const tiposPorCategoria = {
    inventario: [
        { value: 'stock-actual', text: 'Stock actual' },
        { value: 'bajo-stock', text: 'Productos con bajo stock' },
        { value: 'por-categoria', text: 'Inventario por categoría' }
    ],
    recepcion: [
        { value: 'por-fecha', text: 'Recepciones por rango de fechas' },
        { value: 'por-usuario', text: 'Recepciones por usuario' }
    ],
    ventas: [
        { value: 'por-fecha', text: 'Ventas por rango de fechas' },
        { value: 'por-usuario', text: 'Ventas por usuario' },
        { value: 'por-producto', text: 'Ventas por producto' }
    ],
    usuarios: [
        { value: 'actividad', text: 'Actividad por usuario' }
    ]
};

// ===============================
// 2️⃣ CAMBIO DE CATEGORÍA
// ===============================
categoriaReporte.addEventListener('change', () => {
    const categoria = categoriaReporte.value;
    tipoReporte.innerHTML = '';
    tipoReporte.disabled = true;

    if (!categoria) return;

    tipoReporte.disabled = false;
    tipoReporte.innerHTML = `<option value="">-- Seleccione --</option>`;

    tiposPorCategoria[categoria].forEach(tipo => {
        const option = document.createElement('option');
        option.value = tipo.value;
        option.textContent = tipo.text;
        tipoReporte.appendChild(option);
    });
});

// ===============================
// 3️⃣ GENERAR REPORTE
// ===============================
btnGenerar.addEventListener('click', async () => {
    const categoria = categoriaReporte.value;
    const tipo = tipoReporte.value;

    if (!categoria || !tipo) {
        alert('Seleccione categoría y tipo de reporte');
        return;
    }

    const filtros = {
        fechaInicio: document.getElementById('fechaInicio').value,
        fechaFin: document.getElementById('fechaFin').value,
        usuario: document.getElementById('usuario').value,
        categoria: document.getElementById('categoria').value,
        stockMinimo: document.getElementById('stockMinimo').value
    };

    // LIMPIAR TABLA
    tbody.innerHTML = `<tr><td colspan="4">Cargando...</td></tr>`;
    thead.innerHTML = '';

    // 🔥 LLAMADA CENTRAL (IPC)
    const res = await window.api.generarReporte({
        categoria,
        tipo,
        filtros
    });

    if (!res.success || !res.data || res.data.length === 0) {
        tbody.innerHTML = `<tr><td colspan="4">No hay resultados</td></tr>`;
        return;
    }

    renderTabla(res.data);
});

// ===============================
// 4️⃣ RENDER DINÁMICO DE TABLA
// ===============================
function renderTabla(data) {
    tbody.innerHTML = '';
    thead.innerHTML = '';

    // Crear encabezados dinámicos según las claves del primer objeto
    const headers = Object.keys(data[0]);
    const trHead = document.createElement('tr');
    trHead.innerHTML = `<th>#</th>` + headers.map(h => `<th>${h}</th>`).join('');
    thead.appendChild(trHead);

    // Crear filas dinámicas
    data.forEach((row, index) =>{
        const tr = document.createElement('tr'); 
        tr.innerHTML = `<td>${index + 1}</td>` + headers.map(h => `<td>${row[h]}</td>`).join('');
        tbody.appendChild(tr); }); 
}

async function cargarFiltros() {
    // Usuarios
    const usuariosRes = await window.api.obtenerUsuarios();
    const usuarioSelect = document.getElementById('usuario');
    usuariosRes.data.forEach(u => {
        const option = document.createElement('option');
        option.value = u.idUsuario;
        option.textContent = u.nombre;
        usuarioSelect.appendChild(option);
    });

    // Categorías
    const categoriasRes = await window.api.obtenerCategorias();
    const categoriaSelect = document.getElementById('categoria');
    categoriasRes.data.forEach(c => {
        const option = document.createElement('option');
        option.value = c.idCategoria;
        option.textContent = c.nombreCategoria;
        categoriaSelect.appendChild(option);
    });
}

// Ejecutar al cargar la vista
cargarFiltros();
