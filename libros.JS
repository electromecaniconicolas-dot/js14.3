const prompt = require('prompt-sync')({ sigint: true });

class Libro {
    constructor(titulo, autor) {
        this.titulo = titulo;
        this.autor = autor;
        this.prestado = false;
    }
    getDetalles() {
        return `Título: ${this.titulo}, Autor: ${this.autor}${this.prestado ? ' (prestado)' : ''}`;
    }
    prestar() {
        if (!this.prestado) {
            this.prestado = true;
            return `"${this.titulo}" ha sido prestado.`;
        }
        return `Error: "${this.titulo}" ya está prestado.`;
    }

    devolver() {
        if (this.prestado) {
            this.prestado = false;
            return `"${this.titulo}" ha sido devuelto.`;
        }
        return `Error: "${this.titulo}" no estaba prestado.`;
    }
}

const libros = [
    new Libro("Cien Años de Soledad", "Gabriel García Márquez"),
    new Libro("1984", "George Orwell"),
    new Libro("Don Quijote de la Mancha", "Miguel de Cervantes")
];
libros.forEach(l => console.log(l.getDetalles()));
const titulo = prompt("\nIngrese el título del libro que quiere: ").trim();
const libro = libros.find(l => l.titulo.toLowerCase() === titulo.toLowerCase());
if (!libro) {
    console.log("Libro no encontrado.");
} else {
    console.log('\n' + libro.getDetalles());
    if (libro.prestado) {
        console.log(`\nNOTA: Este libro está actualmente prestado y no disponible.`);
    }
    const accion = prompt('¿Desea (p)restar, (d)evolver o (s)alir? [p/d/s]: ').trim().toLowerCase();
    if (accion === 'p') {
        console.log(libro.prestar());
    } else if (accion === 'd') {
        console.log(libro.devolver());
    } else {
        console.log('Salida sin cambios.');
    }
}






    