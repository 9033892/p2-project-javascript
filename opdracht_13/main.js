let jaar = 18;

let leeftijd = prompt("Hoe oud  ben je?");

if (leeftijd >= jaar) {
    document.body.innerHTML = "<h1 style='color: green;'>Welkom!</h1>";
} 
else {
    document.body.innerHTML = "<h1 style='color: red;'>Je mag hier nog niet naar binnen.</h1>";
}

