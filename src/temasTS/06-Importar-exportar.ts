import { type Producto, calcularISV2 } from "./05-desestructura-funciones";

const carrito:Producto[] = [
    { nombre: 'SalinasPad15', precio: 4500},
    { nombre: 'Poco x6 pro', precio: 7500},
    { nombre: 'RTX9090', precio: 9000}
];

const [total,isv]= calcularISV2(carrito)
console.log('Total',total)
console.log('ISV',isv)