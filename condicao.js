let x = "10"
let y = "01"
console.log(x == y); // true (compara valor)






function compararNumeros(num1, num2) {
    if (num1 < num2) {
        return "numero 2 é maior ";
    }else if (num1 === num2) {
        return "os numeros são iguais ";
    } else {
        return "numero 1 é maior ";
    }
}

function number(num1) {
    if (num1 > 0) {
        return "positivo";
    } else if (num1 < 0) {
        return "negativo";
    } else {
        return "numero é 0";
    }
}
function dayofwerk(dia) {
    switch (dia) {
        case 1:
            return "domingo";
        case 2:
            return "segunda";
        case 3:
            return "terça";
        case 4:
            return "quarta";
        case 5:
            return "quinta";
        case 6:
            return "sexta";
        case 7:
            return "sabado";
        default:
            return "dia invalido";
    }
}
