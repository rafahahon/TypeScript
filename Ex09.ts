// Crie uma função mostrar Aluno que recebe um Aluno e retorna:
// "Nome: X, Idade: Y"

const novoAluno2: Aluno = {
  nome: "Otávio",
  idade: 19
};

function mostrarAluno(aluno: Aluno): string {
    return ("Nome: " + aluno.nome + ". Idade: " + aluno.idade);
}

console.log(mostrarAluno(novoAluno2));