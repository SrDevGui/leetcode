// # Exercício 9: Clientes e Compras
// # Crie duas classes:

// # Cliente: com nome e cpf
// # Compra: com produto, valor, quantidade

// # Cada cliente pode ter várias compras.
// # Calcule o total gasto por cada cliente.
// # Exiba o total com duas casas decimais.

// # Exemplo de entrada:
// # Cliente: João (CPF: 123)
// # Compras:
// # - "Arroz", R$5.00, 2
// # - "Feijão", R$7.50, 1

// # Cliente: Maria (CPF: 456)
// # Compras:
// # - "Leite", R$4.00, 3

// # Saída esperada:
// # João (CPF: 123) - Total: R$17.50
// # Maria (CPF: 456) - Total: R$12.00

interface InfoClient{
  nome: string;
  cpf: string;
  product: string;
  valor: number;
  quantity: number;
}


class Cliente{

  nome:string;
  cpf:number;

  constructor(nome, cpf){
    this.nome = nome;
    this.cpf = cpf
  }

  infos(){
    return console.log(`Cliente: ${this.nome} (CPF: ${this.cpf})`)
  }
}


class Compra{

  item:string;
  price:number;
  quantity:number;

  constructor(item, price, quantity){ 
    this.item = item;
    this.price = price;
    this.quantity = quantity;
  }

  totalReturn(){
    let total :number = this.price * this.quantity
    // console.log(`Total purcharse: ${total}`)
    return total
  }

}

let p1 = new Cliente('Gui','8129')
p1.infos()

const compras = [ 

  ["Arroz", 500, 2],
  ["Feijão", 7, 1]

]

let t:number = 0
compras.map((value, index)=>{

  let name = value[0]
  let price = value[1]
  let qtd = value[2]

  let inst = new Compra(name, price, qtd)
  let tt:number = inst.totalReturn()
  t += tt;
  console.log(`Final total ${t}`)

})

