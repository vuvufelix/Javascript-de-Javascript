//fetch("url", {"opições"})

const url = "https://reqres.in/api/users"

fetch(url)
.then((resposta) => resposta.json())
.then((dados) => console.log(dados));

// Fazendo Post

fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"  
    },
    body: JSON.stringify({ name: "Fidelcio Miguel"})
}).then(resposta => resposta.json()).then(dados => console.log(dados.data))

// Para pegar o id
// GET id from URL
const urlSearchParams = new URLSearchParams(window.location.search)
const postId = urlSearchParams.get("id")