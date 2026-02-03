const {contextBridge, ipcRenderer} = require ('electron');

contextBridge.exposeInMainWorld('api', {
    login: (usuario, password) => ipcRenderer.invoke('login', usuario, password),
    obtenerDatosHome: () => ipcRenderer.invoke('home:datos'),
    obtenerInventario: () =>ipcRenderer.invoke('obtener-inventario'),
    buscarProductos: (texto) => ipcRenderer.invoke('productos:buscar', texto),
    guardarRecepcion: (data) => ipcRenderer.invoke('recepcion:guardar', data),
    guardarVenta: (data) => ipcRenderer.invoke('venta:guardar', data),
    buscarProductosVentas: (texto) => ipcRenderer.invoke('ventas:buscar', texto),
    generarReporte: (data) => ipcRenderer.invoke('reportes:generar', data),
    obtenerUsuarios: () => ipcRenderer.invoke('reportes:usuarios'),
    obtenerCategorias: () => ipcRenderer.invoke('reportes:categorias'),
});
