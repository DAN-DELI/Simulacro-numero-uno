function realizaOperacion(n1, n2, callback){
    let resultado = callback(n1, n2)
    
    console.log(`El resultado de la operacion es ${resultado}`)
}

// ===================
// CREA LAS 4 CALLBACK
// ===================

function suma(n1, n2){
    return n1 + n2
}

function resta(n1, n2){
    let resta1 = n1 + n2
    let resta2 = n2 - n1

    return {
        resta1, 
        resta2
    }
}

function multiplicacion(n1, n2){
    let multiplicacion1 = n1 * n2
    let multiplicacion2 = n2 * n1

    return{
        multiplicacion1,
        multiplicacion2
    }
}
let n1 = 5
let n2 = 100

let callback = suma
let rta = realizaOperacion(n1, n2, callback)