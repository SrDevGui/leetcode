function sumMultiples(n) {
  let result = 0;
  for (let i = 0; i < n; i++) {
    if (i % 3 == 0 || i % 5 == 0) {
      result += i;
    }
  }
  return result;
}

var i = 10;
for(let b = 0; b < i; b++){
  console.log(b)
}

let num = 10;
console.log(sumMultiples(num));
