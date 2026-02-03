let currentScript = null;
let currentStyle = null;

function loadView(viewName) {
  fetch(`./views/${viewName}/${viewName}.html`)
    .then(res => {
      if (!res.ok) throw new Error('Vista no encontrada');
      return res.text();
    })
    .then(html => {
      const content = document.getElementById('content');
      content.innerHTML = html;

      // eliminar JS anterior
      if (currentScript) {
        currentScript.remove();
        currentScript = null;
      }

      // eliminar CSS anterior
      if (currentStyle) {
        currentStyle.remove();
        currentStyle = null;
      }

      // cargar JS de la vista
      currentScript = document.createElement('script');
      currentScript.src = `./views/${viewName}/${viewName}.js`;
      currentScript.onload = () => {
        if(window[`init${capitalize(viewName)}`]){
          window[`init${capitalize(viewName)}`] ();
        }
      };
      document.body.appendChild(currentScript);

      // cargar CSS de la vista
      currentStyle = document.createElement('link');
      currentStyle.rel = 'stylesheet';
      currentStyle.href = `./views/${viewName}/${viewName}.css`;
      document.head.appendChild(currentStyle);
    })
    .catch(err => {
      document.getElementById('content').innerHTML =
        `<p>Error cargando la vista: ${err.message}</p>`;
    });
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

window.addEventListener('DOMContentLoaded', () => {
  loadView('home');
});