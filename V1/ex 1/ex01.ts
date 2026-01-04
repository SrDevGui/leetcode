interface Transacao {
  nome: string;
  valor: number;
}

const transacoes: Transacao[] = [
  { nome: "Ana", valor: 100 },
  { nome: "João", valor: 50 },
  { nome: "Ana", valor: 200 },
  { nome: "Maria", valor: 75 }
];

const resultado: Record<string, number> = {};

for (const transacao of transacoes) {
  if (!resultado[transacao.nome]) {
    resultado[transacao.nome] = 0;
  }
  resultado[transacao.nome] += transacao.valor;
}

console.log(JSON.stringify(resultado));