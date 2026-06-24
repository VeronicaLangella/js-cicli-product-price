# Esercizio 
Chiedi all'utente di inserire il prezzo di un prodotto. Continua a chiedere prezzi e sommarli al totale finché l'utente non inserisce "0" per terminare. Stampa il totale della spesa.

## Codifica
 ```js
let totale = 0;

while (true) {
    let prezzo = Number(prompt("Inserisci il prezzo del prodotto"));


    if (prezzo === 0) {
        break;
    }

    totale = totale + prezzo;
};

console.log("Totale parziale:€" + totale);
```


