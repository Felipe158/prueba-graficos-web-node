import json

def geneara_datos():
    persona = {
    "nombre": "Juan",
    "edad": 30,
    "ciudad": "Madrid"
}
    return persona

resultado = geneara_datos() 


print(json.dumps(resultado))