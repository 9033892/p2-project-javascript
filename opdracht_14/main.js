let drink = prompt("Wat wil je drinken? (cola, water of koffie)");
let fanta = document.getElementById("tekst");

if (drink === "cola") {
   document.body.innerHTML = "Je krijgt een blikje cola 🥤"
}

if (drink === "water") {
    document.body.innerHTML = "Goed bezig, lekker gezond 💧"
}

if (drink === "koffie") {
    document.body.innerHTML = "Energie incoming ☕"
}

if (drink !== "cola" && drink !== "water" && drink !== "koffie") {
    document.body.innerHTML = "Deze drank bestaat niet! ❌";
}