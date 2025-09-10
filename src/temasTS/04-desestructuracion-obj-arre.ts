interface Reproductor{
    volumen:number,
    segundo:number,
    cancion:string,
    detalles:Detalles
}

interface Detalles{
    autor:string,
    anio:number
}

const reproductor:Reproductor={
    volumen:90,
    segundo:36,
    cancion:'Mess',
    detalles:{
        autor:'Ed Sheeran',
        anio:2015
    }
}

console.log('El volumen actual es de:', reproductor.volumen)
console.log('El segundo actual es de:', reproductor.segundo)
console.log('La cancion actual es de:', reproductor.cancion)
console.log('Los detalles actual es de:', reproductor.detalles)
console.log('El autor actual es de:', reproductor.detalles.autor)
console.log('El anio actual es de:', reproductor.detalles.anio)


//Desestructuracion de objetos
const {volumen, segundo, cancion, detalles}=reproductor
const {autor,anio}=detalles

console.log('El volumen actual es de:', volumen)
console.log('El segundo actual es de:', segundo)
console.log('La cancion actual es de:', cancion)
console.log('El autor actual es de:', autor)
console.log('El anio actual es de:', anio)

const dbz:string[]=['Goku', 'Vegeta', 'Trunks']
console.log('Personaje 1:',dbz[0])
console.log('Personaje 1:',dbz[1])
console.log('Personaje 1:',dbz[2])

const [p1,p2,p3]=dbz
console.log('Personaje 1:',p1)
console.log('Personaje 1:',p2)
console.log('Personaje 1:',p3)