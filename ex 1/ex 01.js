// Exercício 7: Conversão de Dados e Agrupamento
// Você recebe uma lista de transações bancárias. Cada transação tem um nome e um valor. Seu objetivo é:

// Criar um dicionário/objeto onde as chaves são os nomes e os valores são a soma total das transações de cada pessoa.

// Retornar o resultado como JSON.



const transacoes = [
    { nome: "Alice", valor: 100 },
    { nome: "Bob", valor: 200 },
    { nome: "Alice", valor: 50 },
    { nome: "Bob", valor: 150 },
    { nome: "Carlos", valor: 300 }
];

// saida esperada
// {"Alice": 150, "Bob": 350, "Carlos": 300}


let soma = 0
let person = []
let resultado = {}

for(const transacao of transacoes) {
    if(!resultado[transacao.nome]){  //Verifica se já existe uma chave para o nome da pessoa no objeto resultado
        resultado[transacao.nome] = 0; //Se não existir, cria essa chave e inicializa com 0.
    }
    resultado[transacao.nome] += transacao.valor; //Soma o valor da transação ao total acumulado para aquela pessoa.
}
console.log(JSON.stringify(resultado))
