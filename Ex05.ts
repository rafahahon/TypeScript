// Crie uma função saudacao que recebe um nome opcional e retorna:
// "Olá, visitante" se não tiver nome
// "Olá, [nome]" se tiver

//? -> define que a informação é opcional 
function saudacao(nome?: string) {
    // if(nome) {
    //     console.log("Olá, " + nome + "!")
    // }
    // else {
    //     console.log("Olá, visitante!")
    // }

    // if ternário
    // ? -> se  for verdadeiro : -> se for falso
    return nome ? "Olá, " + nome : "Olá, visitante";
}

console.log(saudacao());