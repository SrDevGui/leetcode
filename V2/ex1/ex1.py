#Write a program that receives a positive
#integer n and returns the sum of all multiples of 3 or 5 less than n.

# print("Write a number")

def sum_num(n):
    result = 0
    for i in range(n):
        if i % 3 == 0 or i % 5 == 0:
            result += i
    print(result)

n = int(input("Enter a positive number: \n"))
sum_num(n)