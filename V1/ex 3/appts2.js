var Compra = /** @class */ (function () {
    function Compra(produto, valor, quantidade) {
        this.produto = produto;
        this.valor = valor;
        this.quantidade = quantidade;
    }
    Compra.prototype.total = function () {
        return this.valor * this.quantidade;
    };
    return Compra;
}());
var Client = /** @class */ (function () {
    function Client(nome, cpf) {
        this.nome = nome;
        this.cpf = cpf;
        this.compras = [];
    }
    Client.prototype.adicionarCompra = function (compra) {
        this.compras.push(compra);
    };
    Client.prototype.totalGasto = function () {
        return this.compras.reduce(function (acc, compra) { return acc + compra.total(); }, 0);
    };
    Client.prototype.info = function () {
        return "".concat(this.nome, " (CPF: ").concat(this.cpf, ") - Total: R").concat(this.totalGasto().toFixed(2));
    };
    return Client;
}());
var client = new Client("Maria", "456");
client.adicionarCompra(new Compra("Leite", 4.00, 3));
console.log(client.info());
