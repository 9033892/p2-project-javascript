let box = document.getElementById("box");

box.addEventListener("mouseover",color_c);

box.addEventListener("mouseout",color_c_out )

function color_c() {
box.style.backgroundColor = "green";
}

function color_c_out () {
box.style.backgroundColor = "blue";
}