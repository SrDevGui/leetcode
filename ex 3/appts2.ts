class Compra {
  constructor(
    public produto: string,
    public valor: number,
    public quantidade: number

  ){}
  total(): number{
    return this.valor * this.quantidade;
  }
}

class Client {
  public compras: Compra [] = [];

  constructor(public nome: string, public cpf: string) {}
  
  adicionarCompra(compra: Compra): void {
    this.compras.push(compra);
  }

  totalGasto(): number{
    return this.compras.reduce((acc, compra)=> acc + compra.total(),0)
  }

  info(): string{
    return `${this.nome} (CPF: ${this.cpf}) - Total: R${this.totalGasto().toFixed(2)}`;
  }
  
}

const client = new Client("Maria","456");
client.adicionarCompra(new Compra("Leite", 4.00, 3));
console.log(client.info())