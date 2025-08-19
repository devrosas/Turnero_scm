class TurnoManager {
    constructor() {
        console.log("🔧 Inicializando TurnoManager...");
        
        // Elementos del DOM
        this.overlay = document.querySelector(".overlay-turno");
        this.numeroTurnoMaximizado = document.getElementById("numero-turno-maximizado");
        this.basculaTurnoMaximizado = document.getElementById("bascula-turno-maximizado");
        this.numeroTurnoNormal = document.getElementById("numero-turno");
        this.basculaTurnoNormal = document.getElementById("bascula-turno");
        
        console.log("📋 Elementos del DOM obtenidos:", {
            overlay: this.overlay,
            numeroTurnoMaximizado: this.numeroTurnoMaximizado,
            basculaTurnoMaximizado: this.basculaTurnoMaximizado,
            numeroTurnoNormal: this.numeroTurnoNormal,
            basculaTurnoNormal: this.basculaTurnoNormal
        });

        // Verificar si los elementos existen
        if (!this.overlay) console.error("❌ ERROR: No se encontró el overlay");
        if (!this.numeroTurnoMaximizado) console.error("❌ ERROR: No se encontró numero-turno-maximizado");
        if (!this.basculaTurnoMaximizado) console.error("❌ ERROR: No se encontró bascula-turno-maximizado");
        if (!this.numeroTurnoNormal) console.error("❌ ERROR: No se encontró numero-turno");
        if (!this.basculaTurnoNormal) console.error("❌ ERROR: No se encontró bascula-turno");
    }

    mostrarOverlay(turnoActual, basculaId) {
        console.log("🎬 MOSTRAR OVERLAY - Turno:", turnoActual, "Báscula:", basculaId);
        
        // Verificar que los elementos existen antes de usarlos
        if (!this.numeroTurnoMaximizado || !this.basculaTurnoMaximizado || !this.overlay) {
            console.error("❌ ERROR: Elementos del overlay no encontrados");
            return;
        }

        // Actualizar el contenido del overlay
        this.numeroTurnoMaximizado.textContent = turnoActual;
        this.basculaTurnoMaximizado.textContent = `Báscula: ${basculaId}`;

        // Mostrar el overlay con la clase activo
        this.overlay.classList.add("activo");
        console.log("✅ Overlay mostrado - Clases:", this.overlay.className);

        // Ocultar el overlay después de 3 segundos
        setTimeout(() => {
            console.log("⏰ Ocultando overlay después de 3 segundos");
            this.ocultarOverlay();
        }, 3000);
    }

    ocultarOverlay() {
        console.log("👋 OCULTAR OVERLAY");
        if (this.overlay) {
            this.overlay.classList.remove("activo");
            console.log("✅ Overlay ocultado");
        } else {
            console.error("❌ ERROR: No se puede ocultar overlay - elemento no encontrado");
        }
    }

    actualizarInterfaz(turnoActual, basculaId) {
        console.log("🔄 ACTUALIZAR INTERFAZ - Turno:", turnoActual, "Báscula:", basculaId);
        
        if (this.numeroTurnoNormal && this.basculaTurnoNormal) {
            this.numeroTurnoNormal.textContent = `${turnoActual}`;
            this.basculaTurnoNormal.textContent = `BASCULA: ${basculaId}`;
            console.log("✅ Interfaz normal actualizada");
        } else {
            console.error("❌ ERROR: No se pueden actualizar elementos de interfaz normal");
        }
    }

    // Método de prueba para verificar que funciona
    probarOverlay() {
        console.log("🧪 PROBANDO OVERLAY MANUALMENTE");
        this.mostrarOverlay(99, 5);
    }
}

// Exportar una instancia de TurnoManager
export const turnoManager = new TurnoManager();