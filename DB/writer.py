from influxdb_client import InfluxDBClient, Point, WriteOptions
import time, random

# Configuración
url = "http://localhost:8086"
token = "YjaYRt1d8hSb3eptBdWy87e4mCiug5Hhib1WW3we9DlNcG0KpHrzsOMOPwbfSpOQ_QiI9YBPmyBhADrtOgYIkw=="       # generado desde el panel web
org = "mi_org"
bucket = "mi_bucket"

# Cliente
client = InfluxDBClient(url=url, token=token, org=org)
write_api = client.write_api(write_options=WriteOptions(batch_size=1))

while True:
    temp = random.uniform(20, 30)  # simulamos temperatura
    point = Point("temperatura").tag("sensor", "py1").field("valor", temp)
    write_api.write(bucket=bucket, org=org, record=point)
    print(f"Escribiendo: {temp:.2f}")
    time.sleep(2)
