// Crie uma função formatarId que aceita number ou string e retorna uma string formatada:
// "ID: valor"

function formatarId(Id: string | number): string {
    return ("ID: " + Id);
}

console.log(formatarId(147));