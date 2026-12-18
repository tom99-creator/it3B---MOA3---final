//univerzální napojovač pro service-worker 
if("serviceWorker" in navigator) {
    window.addEventListener("load", ()=> {
        navigator.serviceWorker.register("sw.js")
        .then(registration => {
            console.log("SW registered");
        })
        .catch(error => {
            console.log("SW registration failed: ", error);
        });
    });
}

//promenna s hodnotou citace
let counter = 0;
//konstanty s maximem a minimem
const MAX_COUNTER_VAL = 10;
const MIN_COUNTER_VAL = -10;

/* NEVYUŽITÉ

function add() {
    if(counter < MAX_COUNTER_VAL) { //ZAJISTÍM, ŽE NEBUDE POČÍTAT DÁLE NEŽ ZADANÉ ČÍSLO KONSTANTY
    //zvýšíme aktuální hodnotu čítače
    counter++;
    //najdeme span a zapíšeme do něj novou hodnotu
    document.getElementById("counter_span").innerText = counter;
    }
}

function sub() {
    if(counter > MAX_COUNTER_VAL) { //odečítá hodnotu, tak proto pr
    //SNIŽOVÁNÍ AKTUÁLNÍHO HODNOTU ČÍSLA
    counter--;
    //najdeme span a zapíšeme do něj novou hodnotu
    document.getElementById("counter_span").innerText = counter;
    }
}

function reset() {
    //aktuální hodnotu nastaví na nulu a tak je vidět
    counter = 0;
    //najdeme span a zapíšeme do něj novou hodnotu
    document.getElementById("counter_span").innerText = counter;
    }

NEVYUŽITÉ 9*/ 

    function upravCounter(operation){
    
        let pom = 1;
        if(document.getElementById("double_check").checked) {
            pom = 2;
        }

        switch (operation) {
            
            case "add":
                if (counter < MAX_COUNTER_VAL) {
                   // counter = counter + pom; (STEJNÝ ZÁPIS)
                   counter += pom;
                }
                break;

            case "sub":
                if (counter > MIN_COUNTER_VAL) {
                   // counter = counter - pom; (STEJNÝ ZÁPIS)
                }  counter -= pom;
                break;


             case "reset":
                counter = 0;
                break;
        }

        //nová hodnota counteru se uloží do spanu
        document.getElementById("counter_span").innerText = counter;
       
       //sem se pise kod, ktery se spusti pro refreshi stránky
        window.onload = function() {
            document.getElementById("counter_span").innerText = counter;


        }
    }