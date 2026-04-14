// Crie um tipo Produto com:
// nome (string)
// preco (number)
// emPromocao (boolean)
// Crie uma função calcularPrecoFinal que:
// recebe um produto
// se estiver em promoção → aplica 10% de desconto
// retorna o preço final

type Produto = {
    nome: string,
    preco: number,
    emPromocao: boolean;
}

const produto: Produto = {
    nome: "Sabão",
    preco: 5.50,
    emPromocao: true
};

const produto2: Produto = {
    nome: "Pasta de dente",
    preco: 19.90,
    emPromocao: true
};

function calcularPrecoFinal(produto: Produto): string{
    if(produto.emPromocao) {
        return ("O preço do produto: " + produto.nome + " é: R$ " + produto.preco / 1.1);
    }
    else {
        return ("Produto não está em promoção.")
    }
}

console.log(calcularPrecoFinal(produto2))