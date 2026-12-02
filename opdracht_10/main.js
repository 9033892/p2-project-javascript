function groet_ochtend() {
    document.getElementById("goed").innerText = "Goedemorgen!"
    document.getElementById("goed").style.backgroundColor = "lightyellow";
    document.body.style.color = "black"
}

function groet_middag() {
    document.getElementById("goed").innerText = "Goedemiddag!"
    document.getElementById("goed").style.backgroundColor = "moccasin";
    document.body.style.color = "black"
}

function groet_avond() {
    document.getElementById("goed").innerText = "Goedenavond!"
    document.getElementById("goed").style.backgroundColor = "darkblue";
    document.body.style.color = "white"
}