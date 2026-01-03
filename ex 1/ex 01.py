import json
transacoes = [
    {"nome": "Alice", "valor": 100},
    {"nome": "Bob", "valor": 200},
    {"nome": "Alice", "valor": 50},
    {"nome": "Bob", "valor": 150},
    {"nome": "Carlos", "valor": 300}
]

# saida esperada
# {"Alice": 150, "Bob": 350, "Carlos": 300}

resultado = {}
for transacao in transacoes:

    nome = transacao["nome"]
    valor = transacao["valor"]
    
    if nome not in resultado:
        resultado[nome] = 0
    resultado[nome] += valor

json.dumps(resultado)
print(resultado)