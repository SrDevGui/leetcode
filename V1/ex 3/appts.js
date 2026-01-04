// # Exercício 9: Clientes e Compras
// # Crie duas classes:
var Cliente = /** @class */ (function () {
    function Cliente(nome, cpf) {
        this.nome = nome;
        this.cpf = cpf;
    }
    Cliente.prototype.infos = function () {
        return console.log("Cliente: ".concat(this.nome, " (CPF: ").concat(this.cpf, ")"));
    };
    return Cliente;
}());
var Compra = /** @class */ (function () {
    function Compra(item, price, quantity) {
        this.item = item;
        this.price = price;
        this.quantity = quantity;
    }
    Compra.prototype.totalReturn = function () {
        var total = this.price * this.quantity;
        // console.log(`Total purcharse: ${total}`)
        return total;
    };
    return Compra;
}());
var p1 = new Cliente('Gui', '8129');
p1.infos();
var compras = [
    ["Arroz", 500, 2],
    ["Feijão", 7, 1]
];
var t = 0;
compras.map(function (value, index) {
    var name = value[0];
    var price = value[1];
    var qtd = value[2];
    var inst = new Compra(name, price, qtd);
    var tt = inst.totalReturn();
    t += tt;
    console.log("Final total ".concat(t));
});
