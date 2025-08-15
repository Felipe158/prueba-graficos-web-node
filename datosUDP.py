import socket
import json
import time
import random

# Dirección y puerto destino
UDP_IP = "127.0.0.1"
UDP_PORT = 5000

# Crear socket UDP
sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)

while True:
    # Simular un valor aleatorio
    data = {
        "valor": random.randint(10, 100)  # número entre 10 y 100
    }

    # Convertir a JSON
    message = json.dumps(data).encode('utf-8')

    # Enviar paquete
    sock.sendto(message, (UDP_IP, UDP_PORT))
    print(f"Enviado: {message}")

    time.sleep(1)  # esperar 1 segundo
