const form = document.getElementById("form-feedback");
const inputNome = document.getElementById("nome");
const inputComentario = document.getElementById("comentario");
const mensagem = document.getElementById("mensagem-feedback");
const listaComentarios = document.getElementById("lista-comentarios");




form.addEventListener("submit", function(event){
    event.preventDefault(); 


const nomeDigitado = inputNome.value.trim(); 
const comentarioDigitado = inputComentario.value.trim();
console.log(nomeDigitado);


if(nomeDigitado === "" || comentarioDigitado === "") {
    mensagem.textContent = "Erro: Preencha todos os campos!";
    mensagem.style.color = "red"; 
 } else {
    mensagem.textContent = "Feedback enviado com sucesso!";
    mensagem.style.color = "green";
}
const novoItem = document.createElement("li"); 
novoItem.textContent = nomeDigitado + " disse: " + comentarioDigitado;
listaComentarios.appendChild(novoItem); 

inputNome.value = "";
inputComentario.value = ""; 
});
