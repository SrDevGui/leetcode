const data = '{"usuarios": [{"nome": "Alice"}, {"nome": "Bob"}, {"nome": "Charlie"}]}';

const x = JSON.parse(data);

console.log("Res:", x);

let res = [];

x["usuarios"].map((val,index)=>{
  res.push(val["nome"])
})
console.log("ress", res)