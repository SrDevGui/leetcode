# Exercício 9: Clientes e Compras
# Crie duas classes:

# Cliente: com nome e cpf
# Compra: com produto, valor, quantidade

# Cada cliente pode ter várias compras.
# Calcule o total gasto por cada cliente.
# Exiba o total com duas casas decimais.

# Exemplo de entrada:
# Cliente: João (CPF: 123)
# Compras:
# - "Arroz", R$5.00, 2
# - "Feijão", R$7.50, 1

# Cliente: Maria (CPF: 456)
# Compras:
# - "Leite", R$4.00, 3

# Saída esperada:
# João (CPF: 123) - Total: R$17.50
# Maria (CPF: 456) - Total: R$12.00

class Client:
    def __init__(self, nome, cpf):
        self.nome = nome
        self.cpf = cpf

    def info(self):


        print(f"Cliente: {self.nome} (CPF: {self.cpf})")


class Purchase:
    def __init__(self, product, value, quantity):
        self.product = product 
        self.value = value 
        self.quantity = quantity

    def total_value(self):
        total = self.value * self.quantity
        # print("Total of purchase:", total)
        return total
    


purchase_nome, purchase_cpf = input("Digite seu nome e cpf :").split()
purchase_loop = int(input("Digite quantos items comprou: "))

c1 = Client(purchase_nome,purchase_cpf)
c1.info()


tt = 0
for item in range(purchase_loop):
    purchase_item ,purchase_price, purchase_quantity = input("Digite o nome, preco e quantidade :").split()

    c1_p = Purchase(purchase_item, float(purchase_price), int(purchase_quantity))

    tt += c1_p.total_value()

print(f"Total da compra {tt}")


