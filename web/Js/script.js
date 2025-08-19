import { ConfigManager } from './modules/ConfigManager.js';
import { ProductosManager } from './modules/ProductosManager.js';
import { turnoManager } from './modules/turnomanager.js';

// Inicializar los módulos
const configManager = new ConfigManager();
const productosManager = new ProductosManager();

// Función para configurar eventos
function configurarEventos() {
    console.log("🔧 Configurando eventos...");
    
    // Evento para actualizar precios
    document.getElementById("actualizar-precios").addEventListener("click", function(e) {
        e.preventDefault();
        document.getElementById("input-excel").click();
    });

    // Evento para cambiar fondo
    document.getElementById("cambiar-fondo").addEventListener("click", function(e) {
        e.preventDefault();
        document.getElementById("input-fondo").click();
    });

    // Evento para cambiar sonido
    document.getElementById("cambiar-sonido").addEventListener("click", function(e) {
        e.preventDefault();
        document.getElementById("input-sonido").click();
    });

    // Evento para seleccionar galería
    document.getElementById("seleccionar-galeria").addEventListener("click", function(e) {
        e.preventDefault();
        document.getElementById("input-galeria").click();
    });

    // Evento para actualizar página
    document.getElementById("actualizar-pagina").addEventListener("click", function(e) {
        e.preventDefault();
        location.reload();
    });

    // Configurar eventos para los inputs de archivos
    document.getElementById("input-fondo").addEventListener("change", function(e) {
        configManager.cambiarFondo(e);
    });

    document.getElementById("input-sonido").addEventListener("change", function(e) {
        configManager.cambiarSonido(e);
    });

    document.getElementById("input-galeria").addEventListener("change", function(e) {
        configManager.seleccionarGaleria(e);
    });

    document.getElementById("input-excel").addEventListener("change", function(e) {
        configManager.actualizarPreciosDesdeExcel(e);
    });

    // 🔥 AGREGAR EVENTO DE PRUEBA TEMPORAL
    document.addEventListener("keydown", function(e) {
        if (e.key === "t" || e.key === "T") {
            console.log("🔥 TECLA T PRESIONADA - Probando overlay manualmente");
            turnoManager.probarOverlay();
        }
    });

    console.log("✅ Eventos configurados correctamente");
}

// Función para inicializar la aplicación
function inicializarAplicacion() {
    console.log("🚀 Inicializando aplicación...");

    // Cargar la configuración inicial (fondo, logo, sonido, etc.)
    configManager.cargarConfiguracionInicial();

    // Cargar productos y promociones
    productosManager.cargarProductos();
    productosManager.cargarPromociones();

    // Configurar eventos de la interfaz
    configurarEventos();

    console.log("✅ Aplicación inicializada correctamente");
    console.log("💡 Presiona la tecla 'T' para probar el overlay manualmente");
}

// Función para manejar la actualización del turno desde Python
function actualizarTurnoDesdePython(turnoActual, basculaId) {
    console.log("🐍📞 Llamada desde Python - Turno:", turnoActual, "Báscula:", basculaId);
    
    // Actualizar la interfaz normal
    turnoManager.actualizarInterfaz(turnoActual, basculaId);
    
    // Mostrar el overlay
    turnoManager.mostrarOverlay(turnoActual, basculaId);
}

// Exponer la función a Eel
eel.expose(actualizarTurnoDesdePython);

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener("DOMContentLoaded", inicializarAplicacion);

function enterFullScreen() {
    console.log("🖥️ Entrando a pantalla completa...");
    let elem = document.documentElement;
    if (elem.requestFullscreen) {
        elem.requestFullscreen();
    } else if (elem.mozRequestFullScreen) {
        elem.mozRequestFullScreen();
    } else if (elem.webkitRequestFullscreen) {
        elem.webkitRequestFullscreen();
    } else if (elem.msRequestFullscreen) {
        elem.msRequestFullscreen();
    }
    console.log("✅ Pantalla completa activada");
}

// Ejecutar pantalla completa después de que cargue la página
document.addEventListener("DOMContentLoaded", function() {
    setTimeout(enterFullScreen, 1000);
});