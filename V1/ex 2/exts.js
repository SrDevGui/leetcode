// # Exercise 8: Product Class and Stock
// # Create a class (or equivalent structure) called Product with the following attributes:
var Product = /** @class */ (function () {
    function Product(name, price, quantity) {
        this.name = name;
        this.price = price;
        this.quantity = quantity;
    }
    Product.prototype.totalValue = function () {
        var total = this.price * this.quantity;
        console.log(this.quantity, "units of", this.name, "results a", "total $", total);
        return total;
    };
    return Product;
}());
// let purchase_one = new Product('rice', 12, 3)
// console.log(purchase_one)
var arr = [
    ["Rice", "5.00", "10"],
    ["Beans", "7.50", "8"],
    ["Oil", "4.25", "5"]
];
var y = 0;
function passItems(name, price, quantity) {
    var purchase_0 = new Product(name, price, quantity);
    var t = purchase_0.totalValue();
    y += t;
    console.log(y);
}
arr.map(function (val, index) {
    passItems(val[0], val[1], val[2]);
});
