// A coleção set não permite a entrada duplicada de valores, ou seja não pode ter valores duplicadas.

const caixa = document.getElementById("caixa")

let musicas = new Set(["Musica 1", "musica boa", "musica2"])

// Para adicionar valores na coleção
musicas.add("musica muito legal")
musicas.add("Musica 1")

//console.log(musicas)