let aantal = 0;

function updateScherm() {
    teller.textContent = aantal;
}

function toevoegen() {
    aantal++;
    updateScherm();
}

function verminderen() {
    if (aantal > 0) {
        aantal--;
    }
    updateScherm();
}

function resetten() {
    aantal = 0;
    updateScherm();
}