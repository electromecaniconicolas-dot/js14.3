
const prompt = require('prompt-sync')({ sigint: true });

class Carrito {
	constructor() {
		this.productos = [];
		this.total = 0;
	}
	agregarProducto(nombre, precio) {
		if (!nombre || typeof precio !== 'number' || isNaN(precio) || precio < 0) {
			throw new Error('Parametros inválidos: nombre (string) y precio (number >= 0)');
		}
		this.productos.push({ nombre, precio });
		this.total += precio;
	}
	calcularDescuento() {
		const total = this.total;
		let descuento = 0;
		if (total > 100) {
			descuento = 0.10; 
		} else if (total > 50 && total <= 100) {
			descuento = 0.05; 
		} else {
			descuento = 0;
		}

		if (descuento > 0) {
			const montoDescuento = parseFloat((total * descuento).toFixed(2));
			const totalConDescuento = parseFloat((total - montoDescuento).toFixed(2));
			console.log(`Total: $${total.toFixed(2)} — Descuento aplicado: ${descuento * 100}% ($${montoDescuento.toFixed(2)}) — Total a pagar: $${totalConDescuento.toFixed(2)}`);
			return { descuento: montoDescuento, totalConDescuento };
		}

		console.log(`Total: $${total.toFixed(2)} — No corresponde descuento.`);
		return { descuento: 0, totalConDescuento: total };
	}
}
if (require.main === module) {
	const carrito = new Carrito();
	console.log('Ingrese productos para el carrito. Escriba "salir" como nombre para terminar.');

	while (true) {
		const nombre = prompt('\nNombre del producto (o "salir"): ').trim();
		if (!nombre) {
			console.log('Nombre vacío, intente de nuevo.');
			continue;
		}
		if (nombre.toLowerCase() === 'salir') break;

		const precioInput = prompt('Precio del producto (número): ').trim();
		const precio = parseFloat(precioInput.replace(',', '.'));
		if (isNaN(precio) || precio < 0) {
			console.log('Precio inválido. Ingrese un número mayor o igual a 0.');
			continue;
		}

		try {
			carrito.agregarProducto(nombre, precio);
			console.log(`Producto agregado: ${nombre} — $${precio.toFixed(2)}`);
			console.log(`Subtotal: $${carrito.total.toFixed(2)}`);
		} catch (err) {
			console.log('Error al agregar producto:', err.message);
		}
	}

	console.log('\nResumen del carrito:');
	carrito.productos.forEach((p, i) => console.log(`${i + 1}. ${p.nombre} — $${p.precio.toFixed(2)}`));
	carrito.calcularDescuento();
}


