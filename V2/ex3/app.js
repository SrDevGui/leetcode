const produtos = [
  { nome: "Mouse", preco: 25 },
  { nome: "Teclado", preco: 75 },
  { nome: "Monitor", preco: 400 },
  { nome: "Fone de Ouvido", preco: 50 },
  { nome: "Cadeira", preco: 150 }
];

let p_50 = [];

// for(let i = 0; i < produtos.length; i ++){
//   console.log(produtos[i]["nome"])
//   if(produtos[i]["preco"] > 50){
//     p_50.push(produtos[i]["nome"])
//   }
// }

// console.log("Produtos finais", p_50)
let res = []
produtos.map((val, index)=>{
  if(val["preco"] > 50){
    // console.log(val["nome"])
    res.push(val["nome"])
  }
})
console.log(res)
