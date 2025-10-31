const prompt = require('prompt-sync')();

this.product= []
const comprar = prompt("¿Qué producto desea comprar?: ");
this.product.push(comprar);
const comprar2 = prompt("¿Qué otro producto desea comprar?: ");
this.product.push(comprar2);
const comprar3 = prompt("¿Qué otro producto desea comprar?: ");
this.product.push(comprar3);
console.log("Ha comprado: " + this.product.join(", "));
