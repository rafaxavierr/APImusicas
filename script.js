//Criação JSON

var json1 = `{
    "id": 1,
    "nome": "2 Much",
    "cantor": "Justin Bieber",
    "imagem": "<img src='img/2much.jpg' width='300px'>",

    "link": "https://nirvana.com" 
}`;
var json2 = `{
    "id": 2,
    "nome": "Congratulations",
    "cantor": "Mac Miller, Ariana Grande",
    "imagem": "<img src='img/congratulations.jpg' width='250px'>",

    "link": "https://nirvana2.com" 
}`;
var json3 = `{
    "id": 3,
    "nome": "Video Games",
    "cantor": "Lana Del Rey",
    "imagem": "<img src='img/videogames.jpg' width='300px'>",

    "link": "https://nirvana2.com" 
}`;
var json4 = `{
    "id": 4,
    "nome": "Mirrors",
    "cantor": "Justin Timberlake",
    "imagem": "<img src='img/mirrors.jpg' width='300px'>",

    "link": "https://nirvana2.com" 
}`;
var json5 = `{
    "id": 5,
    "nome": "Iris",
    "cantor": "The Goo Goo Dolls",
    "imagem": "<img src='img/iris.jpg' width='300px'>",

    "link": "https://nirvana2.com" 
}`;

//Converter o texto STRING para JSON 
var dados1 = JSON.parse(json1)
var dados2 = JSON.parse(json2)
var dados3 = JSON.parse(json3)
var dados4 = JSON.parse(json4)
var dados5 = JSON.parse(json5)


//FRONT-END
function apertar1() {
    document.getElementById('imagem').innerHTML = dados1.imagem
    document.getElementById('nome').innerHTML = dados1.nome
    document.getElementById('cantor').innerHTML = dados1.cantor
}
function apertar2(){
    document.getElementById('nome').innerHTML = dados2.nome
    document.getElementById('imagem').innerHTML = dados2.imagem
    document.getElementById('cantor').innerHTML = dados2.cantor
}
function apertar3(){
    document.getElementById('nome').innerHTML = dados3.nome
    document.getElementById('imagem').innerHTML = dados3.imagem
    document.getElementById('cantor').innerHTML = dados3.cantor
}

function apertar4(){
    document.getElementById('nome').innerHTML = dados4.nome
    document.getElementById('imagem').innerHTML = dados4.imagem
    document.getElementById('cantor').innerHTML = dados4.cantor
}

function apertar5(){
    document.getElementById('nome').innerHTML = dados5.nome
    document.getElementById('imagem').innerHTML = dados5.imagem
    document.getElementById('cantor').innerHTML = dados5.cantor
}


console.log(dados1)
console.log(dados2)
console.log(dados3)
console.log(dados4)
console.log(dados5)