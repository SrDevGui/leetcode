# Exercise 8: Product Class and Stock
# Create a class (or equivalent structure) called Product with the following attributes:

# name (string)
# price (number)
# quantity (number)

# Then, create a list/array of products and:

# Calculate the total value in stock of all products (price × quantity).
# Return the total with two decimal places.

# Example input:

# Products:
# Rice, R$5.00, 10 units
# Beans, R$7.50, 8 units
# Oil, R$4.25, 5 units

# Expected output:
# text
# Copy
# "Total value in stock: R$133.75"

class Product:
    def __init__(self, name, price, quantity):
        self.name = name
        self.price = price
        self.quantity = quantity
    
    def totalValue(self):
        total = self.price * self.quantity
        # total_purchase += total

        print(self.quantity, "units of", self.name, "results a","total $", total)
        return float(total)

def tot(total):
    final += total
    print("Total:", final)

y = 0
def pass_items(name, price, quantity):
    global y
    purchase_one = Product(name, price, quantity)
    # print(purchase_one.name)
    t = purchase_one.totalValue()
    y += t
    print(y)


lists = [
[ "Rice", "5.00", "10"],
[ "Beans", "7.50", "8"],
[ "Oil", "4.25", "5"]
]

for list in lists:
    # print(list[0])
    pass_items(list[0],float(list[1]),int(list[2]))
