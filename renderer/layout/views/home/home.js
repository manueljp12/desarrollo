function initHome(){
    async function cargarDatosHome() {
        try{
            const response = await window.api.obtenerDatosHome();

            if(!response.success){
                throw new Error(response.message);
            }

            document.getElementById('totalProductos').textContent = response.totalProductos;
            document.getElementById('ventasDia').textContent = response.ventasDia;
            document.getElementById('stockBajo').textContent = response.stockBajo;

        } catch (error){
            console.error(error)
            
        }
    }
    cargarDatosHome();

      const btnRefresh = document.getElementById('btnRefresh');
  if (btnRefresh) {
    btnRefresh.addEventListener('click', cargarDatosHome);
  }
}
