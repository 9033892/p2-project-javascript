let budget = 100;
let product = 60;

if (budget >= product) {
    document.body.innerHTML = "<p style='color: green;'>U heeft genoeg geld!</p>";
} 
else {
    document.body.innerHTML = "<p style='color: red;'>Helaas, te weinig geld</p>";
}