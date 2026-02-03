const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

const { login } = require('./controllers/loginController');
const {obtenerDatosHome} = require('./controllers/homeController');
const {obtenerInventario} = require('./controllers/inventarioController');
const {guardarRecepcion, buscarProductos} = require('./controllers/recepcionController');
const {guardarVenta, buscarProductosVentas} = require('./controllers/ventasController');
const { generarReporte, obtenerUsuarios, obtenerCategorias } = require('./controllers/reportesController');



let loginWin = null;
let mainWin = null;

function createLoginWindow() {
  loginWin = new BrowserWindow({
    width: 800,
    height: 600,
    resizable: false,
    webPreferences: {
      preload: path.join(__dirname, 'preloads.js')
    }
  });

  loginWin.loadFile(path.join(__dirname, 'renderer/login/login.html'));

  loginWin.on('closed', () => {
    loginWin = null;
  });
}

function createMainWindow() {
  mainWin = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preloads.js')
    }
  });

  mainWin.loadFile(path.join(__dirname, 'renderer/layout/layout.html'));

  mainWin.on('closed', () => {
    mainWin = null;
  });
}

app.whenReady().then(createLoginWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createLoginWindow();
  }
});

ipcMain.handle('login', async (event, usuario, password) => {
  const result = await login(usuario, password);

  if (result.success) {
    if (loginWin) {
      loginWin.close();
      loginWin = null;
    }
    createMainWindow();
  }

  return result;
});

ipcMain.handle ('home:datos', async () =>{
  return await obtenerDatosHome();
});

ipcMain.handle('obtener-inventario', async () => {
  return await obtenerInventario();
});

ipcMain.handle('recepcion:guardar', async(event, data) => {
  const idUsuario = event.senderFrame.userId || 1;
  return await guardarRecepcion(data, idUsuario);
});

ipcMain.handle('productos:buscar', async (event, texto) => {
  return await buscarProductos(texto);
});

ipcMain.handle('venta:guardar', async (event, data) => {
  const idUsuario = event.senderFrame.userId || 1;
  return await guardarVenta(data,idUsuario)
});

ipcMain.handle('ventas:buscar', async (event, texto) => {
  return await buscarProductosVentas(texto);
});

ipcMain.handle('reportes:generar', async (event, data) => {
  return await generarReporte(data);
});

ipcMain.handle('reportes:usuarios', async () => { 
  return await obtenerUsuarios(); });

ipcMain.handle('reportes:categorias', async () => { 
  return await obtenerCategorias(); });
