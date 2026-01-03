var transacoes = [
    { nome: "Ana", valor: 100 },
    { nome: "João", valor: 50 },
    { nome: "Ana", valor: 200 },
    { nome: "Maria", valor: 75 }
];
var resultado = {};
for (var _i = 0, transacoes_1 = transacoes; _i < transacoes_1.length; _i++) {
    var transacao = transacoes_1[_i];
    if (!resultado[transacao.nome]) {
        resultado[transacao.nome] = 0;
    }
    resultado[transacao.nome] += transacao.valor;
}
console.log(JSON.stringify(resultado));
