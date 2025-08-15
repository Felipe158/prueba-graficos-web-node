import json
import time
import random

for i in range(1000):
    data = {
        "valor": random.randint(1, 100)
    }
    print(json.dumps(data), flush=True)
    time.sleep(1)