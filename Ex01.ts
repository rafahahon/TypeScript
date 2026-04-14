// Declare 3 variáveis e imprima elas:
// nome (string)
// idade (number)
// ativo (boolean)

// let -> variável mais segura e confiável do que a 'var', que pode ser utilizado dentro e fora de uma função
let nome: string = "Rafaella";
let idade: number = 19;
let ativo: boolean = true;

// concatenacao + 
// interpolacao ´${}´
console.log("O nome é: " + nome + ". Tem a idade: " + idade);
console.log(`O nome é ${nome}. Tem a idade: ${idade}.`);