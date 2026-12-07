let product = 60;

let budget = prompt("Hoeveel kost het product dat je wilt kopen?");

if (budget >= product) {
    document.body.innerHTML = "<p style='color: green;'>U heeft genoeg geld!</p>";
} 
else {
    document.body.innerHTML = "<p style='color: red;'>Helaas, te weinig geld</p>";
}