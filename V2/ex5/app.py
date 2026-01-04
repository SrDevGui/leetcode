#Create a class (or equivalent structure) called Product with the following attributes:

#name (string)

#price (number)

#quantity (number)

#Then, create a list/array of products and:

#Calculate the total stock value of all products (price × quantity).

#Return the total with two decimal places.
# from typing import TypeDict
import pprint

class Product:
    def __init__(self, datas: dict):
        self.datas = datas
        print("Datas received", self.datas)

    def process_datas(self):
        p_final = 0

        for key, value in self.datas.items():
            price = float(value[1]["Price"])
            quantity = int(value[2]["Quantity"])
            p_final += price * quantity
            print(f"items {key}: {value}")

        print(f"Preço final {p_final:.2f}")

qtd = int(input("How many products ? \n"))

total = {}
for qs in range(qtd):

    n = input("Product name :\n")
    p = float(input("Price : \n"))
    q = int(float(input("Quantity :")))

    total.update({f"Product {qs}": [{f"Name":n}, {f"Price":p}, {f"Quantity":q}]})


print(total)
run = Product(total)
run.process_datas()
