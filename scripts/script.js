const botaoAdicionar = document.getElementById("botao-adicionar");
const lista = document.getElementById("lista");

botaoAdicionar.addEventListener("click", () =>{
     const li = document.createElement("li"); //cria uma tag li, mais ainda não usa ela

     const texto = document.createElement("p"); //cria o texto (p)
     texto.innerText = "Novo item";

     //criar botão da lixeia 
     const botaoLixeira = document.createElement("button");
     botaoLixeira.innerText = "🗑️";
     botaoLixeira.style.border = "none";
     botaoLixeira.style.cursor = "pointer";
    botaoLixeira.style.backgroundColor = "none";

     //acão de remover o elemento da lista ----------------------------------------------------------------------------------------------
     botaoLixeira.addEventListener("click", () =>{
        li.remove();
     })
     li.appendChild(texto);
     li.appendChild(botaoLixeira);

     lista.appendChild(li);
})