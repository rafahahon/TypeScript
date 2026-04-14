// Crie um array de números e uma função que retorna a soma deles.

let numeros: number[] = [1, 10, 20];

function somar(lista : number[]){
    return lista.reduce((total, n) => total + n, 0);
}

// array
console.log(numeros);
console.log(somar(numeros));