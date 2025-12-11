
import PromptSync from "prompt-sync"
const prompt = PromptSync

//-------------------------
//solicita datos de entrada
//-------------------------

// =================================================
// Creamos funcion que solicite y valide los numeros
// =================================================
function validaLosNumeos(n1, n2){
    while (true){
    let n1 = parseFloat(prompt("Ingrese el numero 1"))
    if(isNaN(n1)){
        alert("El valor es incorrecto, ingrese nuevamente el numero 1")
        continue
    }
    break
}
while (true){
    let n2 = parseFloat(prompt("Ingrese el numero 2"))
    if(isNaN(n2)){
        alert("El valor es incorrecto, ingrese nuevamente el numero 2")
        continue
    }
    break
}
    return{
        n1, n2
    }
}
let numero1 = validaLosNumeos(n1, n2).n1
let numero2 = validaLosNumeos(n1, n2).n2

// Se llama a la funcion validar
validaLosNumeos()
// Se confirma la validacion
console.log(`Se han validado los datos, continuamos con el proceso` )
alert(`Se han validado los datos, continuamos con el proceso` )



// ==========================================
// SOLICITAMOS EL TIPO DE OPERACION QUE DESEA
// ==========================================
alert("Aclaracion: \nn1: Corresponde al primer numero digitado \nn2: Corresponde al segundo numero digitado")
alert("Ingrese el numero correspondiente de la operacion que desea realizar: \n1.Suma: n1 + n2 \n2.Resta: \n     2.1.Resta = n1 - n2 \n     2.2.Resta = n2 - n1 \n3.Multiplicacion: \n     3.1. n1 * n2 \n     3.2. n2 * n1   \n4.Divicion: \n     4.1. n1 / n2 \n     4.2. n2 / n1")
let operacion = parseInt(prompt("Ingrese la operacion que desee realizar"))


switch (operacion) {
    case 1:
        caso = numero1 + numero2;
        break;
    case 2.1:
        caso = n1 - n2;
        break;
    case 2.2:
        caso = n2 - n1;
        break;
    case 3.1:
        caso = n1 * n2;
        break;
    case 3.2:
        caso = n2 * n1;
        break;
    case 4.1:
        caso = n1 / n2;
        break;
    case 4.2:
        caso = n2 / n1;
        break;

    default:
        break;
}

console.log(`El resultado de la operacion es = ${caso}`)