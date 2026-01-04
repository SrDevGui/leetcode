#You receive a JSON (string) containing user information. Your task is:

#Convert the JSON string to a dictionary/object.

#Extract only the usernames and store them in a list/array.

#Convert the list/array of names back into a JSON string.

import json

data = '{"usuarios": [{"nome": "Alice"}, {"nome": "Bob"}, {"nome": "Charlie"}]}'

x = json.loads(data)
nomes = [n["nome"] for n in x["usuarios"]]
print(f"Data {nomes}")