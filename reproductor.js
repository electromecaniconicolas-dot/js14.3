const prompt = require('prompt-sync')({ sigint: true });

class Reproductor {
    constructor() {
        this.cancion = '';
        this.estado = 'detenido';
    }
    reproducir(cancion) {
        if (cancion) {
            this.cancion = cancion;
        }
        if (!this.cancion) {
            console.log("No se ha seleccionado ninguna canción.");
            return;
        }
        this.estado = 'reproduciendo';
        console.log(`Música reproduciendo: "${this.cancion}"`);
    }
    pausar() {
        if (this.estado === 'detenido') {
            console.log("No hay música para pausar.");
            return;
        }
        this.estado = 'pausado';
        console.log("Música pausada");
    }
    detener() {
        if (this.estado === 'detenido') {
            console.log("La música ya está detenida.");
            return;
        }
        this.estado = 'detenido';
        console.log("Música detenida");
    }
    mostrarEstado() {
        if (!this.cancion) {
            console.log("No hay canción seleccionada.");
            return;
        }
        console.log(`Canción actual: "${this.cancion}" - Estado: ${this.estado}`);
    }
}

const reproductor = new Reproductor();
const cancion = prompt("¿Qué canción desea reproducir?: ").trim();
if (cancion) {
    reproductor.reproducir(cancion);
}
let continuar = true;
while (continuar) {
    console.log("\nComandos disponibles: reproducir, pausar, detener, estado, salir");
    const comando = prompt("¿Qué desea hacer?: ").trim().toLowerCase();
    
    switch (comando) {
        case 'reproducir':
            reproductor.reproducir();
            break;
        case 'pausar':
            reproductor.pausar();
            break;
        case 'detener':
            reproductor.detener();
            break;
        case 'estado':
            reproductor.mostrarEstado();
            break;
        case 'salir':
            continuar = false;
            break;
        default:
            console.log("Comando no reconocido. Use: reproducir, pausar, detener, estado, salir");
    }
}

console.log("\nGracias por usar el reproductor de música.");
