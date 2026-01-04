# You receive a list of dictionaries (Python) or an array of objects (JavaScript) representing 
# product information. Your task is:
# Filter only the products that cost more than 50.
# Return a new list/array containing only the names of these products.

produtos = [
    {"nome": "Mouse", "preco": 25},
    {"nome": "Teclado", "preco": 75},
    {"nome": "Monitor", "preco": 400},
    {"nome": "Fone de Ouvido", "preco": 50},
    {"nome": "Cadeira", "preco": 150}
]
print(produtos[0]["nome"])

# product_50 = []

# for p in produtos:
#     if p["preco"] > 50:
#         product_50.append(p["nome"])

# print("Final:", product_50)

p_50 = [x["nome"] for x in produtos if x["preco"] > 50]
print(f"Final {p_50}")