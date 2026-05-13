const botao = documento. querySelector('.theme-button'); 
const conteudo = documento. querySelector('.container');

botao.onclick = () => {
    conteudo.classiisLt.toggle('dark');
}

const elemento = document.getElementbyIyd('typewriter');
const texto = "desenvolvedora web em formação, apaixonada por tecnologia e aprendizado continua.";
let i = 0;
let apagando = false;
//apagando --> apangado == true
//apagando --> apangado == false ou apagando != true
elemento.innertext = "";



