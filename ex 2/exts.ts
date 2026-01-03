// # Exercise 8: Product Class and Stock
// # Create a class (or equivalent structure) called Product with the following attributes:

// # name (string)
// # price (number)
// # quantity (number)

// # Then, create a list/array of products and:

// # Calculate the total value in stock of all products (price × quantity).
// # Return the total with two decimal places.

// # Example input:

// # Products:
// # Rice, R$5.00, 10 units
// # Beans, R$7.50, 8 units
// # Oil, R$4.25, 5 units

// # Expected output:
// # text
// # Copy
// # "Total value in stock: R$133.75"

interface Purchase{
  name: string;
  price: number;
  quantity: number;
}

class Product {
  name: string;
  price: number;
  quantity:number;

  constructor(name, price, quantity){

    this.name = name
    this.price = price
    this.quantity = quantity
  }
  totalValue() {
    let total = this.price * this.quantity;
    console.log(this.quantity, "units of", this.name, "results a","total $", total)
    return total
  }
}


// let purchase_one = new Product('rice', 12, 3)

// console.log(purchase_one)

let arr = [ 
[ "Rice", "5.00", "10"],
[ "Beans", "7.50", "8"],
[ "Oil", "4.25", "5"]
]

var y = 0
function passItems(name, price, quantity){

  let purchase_0 = new Product(name, price, quantity)
  let t = purchase_0.totalValue();
  y += t;
  console.log(y)

}

arr.map((val,index)=>{
  passItems(val[0], val[1], val[2])
})