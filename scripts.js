const formulario = document.querySelector(".formulario");
const mascara = document.querySelector(".mascara-form");

function mostrarform() {
    formulario.style.left = "50%";
    formulario.style.transform = "translatex(-50%)";
    mascara.style.visibility = "visible";
}

function esconderform() {
    formulario.style.left = "-340px";
    formulario.style.transform = "translatex(0)";
    mascara.style.visibility = "hidden";
}



/*
Objetivo: Quando clicar no botão, mostrar o formulário e a máscara.
    1 - Qual botão clicar ?
    2 - Qual formulário ?
    3 - Qual máscara ?
    4 - O que é mostrar ?
        - Trazer o formulário da esquerda para a direita.
        - Centralizar o formulário na tela.
        - Exibir a máscara.


/*function cliquenobotao() {
    alert("Cliquei no botão");
}




/* Funções:
    É um trecho d código,
    que só é executado quando é chamado.

    Palavrinha mágica para criar funções:
        function
    

const sal = "sal";
const arroz = "arroz"
const precosal = 5;
const precoarroz = 2;


function soma(){
    const soma = precosal + precoarroz;
    console.log(soma);
}
console.log(sal);
console.log(arroz);
soma();


/*Variável:
    Caixinha para guardar informações que serão utilizadas.

Palavrinhas mágicas para criar variáveis:
    var = não é mais utilizado.
    let -> permite alterar o valor.
    const -> constante


const sal = "sal";

console.log(sal); */