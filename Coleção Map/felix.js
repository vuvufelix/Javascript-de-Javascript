const func_Map = new Map()

func_Map.set("fidelcio", "Valor de teste")
func_Map.set("operador", "23+43")

if(func_Map.has("fidelciox")) {
    console.log("Valor encontrado")
} else {
    console.log("valor não encontrado na coleção!")
}
