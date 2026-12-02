function light_mode() {
    document.getElementById("goed").innerText = "Good morning!"
    document.getElementById("goed").style.backgroundColor = "lightyellow";
    document.body.style.color = "black";
    document.getElementById("tema-img").src = "images/o-sol-da-manha-cedo-atravessando-uma-floresta-lancando-um-brilho-dourado-na-grama-coberta-de-orvalho-e-criando-um-efeito-bokeh_186802-19485.avif";
    document.getElementById("tema-img").style.width = "300px";
    document.getElementById("tema-img").style.height = "auto";
    document.getElementById("button-color").style.color = "red";
    document.getElementById("button-color2").style.color = "red";
    document.body.style.backgroundColor = "white";
}

function dark_mode() {
    document.getElementById("goed").innerText = "Good night!"
    document.getElementById("goed").style.backgroundColor = "darkblue";
    document.body.style.color = "white";
    document.getElementById("tema-img").src = "images/Lua-Azul-microlua-e-Antares-na-mesma-noite-o-que-vai-acontecer-no-ceu-em-31-de-maio.jpg";
    document.getElementById("tema-img").style.width = "300px";
    document.getElementById("tema-img").style.height = "auto";
    document.getElementById("button-color").style.color = "darkblue";
    document.getElementById("button-color2").style.color = "darkblue";
    document.body.style.backgroundColor = "black";
}

document.getElementById("tema-img").style.width = "300px";
document.getElementById("tema-img").style.height = "auto";

