// Validação do formulário

const formulario = document.getElementById("formContato");

formulario.addEventListener("submit", function(event){

    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    const regexEmail =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(nome === "" || email === "" || mensagem === ""){
        alert("Preencha todos os campos.");
        return;
    }

    if(!regexEmail.test(email)){
        alert("Digite um e-mail válido.");
        return;
    }

    alert("Mensagem enviada com sucesso!");

    formulario.reset();
});


// Tema claro/escuro

const temaBtn = document.getElementById("temaBtn");

temaBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        temaBtn.innerHTML = "☀️ Tema Claro";
    }else{
        temaBtn.innerHTML = "🌙 Tema Escuro";
    }

});