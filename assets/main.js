console.log("file js caricato");

let totale = 0;

while (true) {
    let prezzo = Number(prompt("Inserisci il prezzo del prodotto"));


    if (prezzo === 0) {
        break;
    }

    totale = totale + prezzo;
};

console.log("Totale parziale:€" + totale);