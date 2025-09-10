interface Alumno{
    nombre:string
    edad:number
    activo:boolean
    email?:string
    nota:number | string
}




const alumno:Alumno = {
    nombre:"juan",
    edad:23,
    activo:true,
    nota:8.5
}

console.table(alumno)

let mascotas:string[]=['perro','gato','pez']
mascotas.push('tiburon')
console.log(mascotas)
mascotas[1]='loro'
console.log(mascotas)


let edades:(number|string)[]=[23,45,67,'89']
edades.push(90)
edades.push(48)
console.log(edades)
edades[2]='111'
console.log(edades)