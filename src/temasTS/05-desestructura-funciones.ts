export interface Producto{
    nombre:string,
    precio:number
}

const refrigerador:Producto={
    nombre:'SaliFrigerator',
    precio:999999
}

const mesa:Producto={
    nombre:'mesa portatil 5000',
    precio:1
}

function calcularISV(productos:Producto[]):number{
    let total=0
    for(let producto of productos){
        total+=producto.precio
}
    return total*0.15
}

const articulo = [refrigerador,mesa]
const isv=calcularISV(articulo)
console.log('ISV:',isv)

export function calcularISV2(productos:Producto[]):[number,number]{
    let total=0
    for(let producto of productos){
        total+=producto.precio
}
    return [total,total*0.15]
}

const[total,isv2]=calcularISV2(articulo)
console.log('Total:',total)
console.log('ISv 2:',isv2)