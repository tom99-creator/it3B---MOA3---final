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

function pocitej() {
    //stahneme operandy
    const op1 = parseFloat(document.getElementById("operand1").value); // i když je typu number, bohužel javascript ho "stahuje / příjimá jakk String -> proto parse"
    const op2 = parseFloat(document.getElementById("operand2").value);
    //stahneme operaci a nechame ji jako typ String
    const operation = document.getElementById(operace).value
    // když se parsefloat nepodaří "vymlátit" desetinné číslo, vypíše NaN -> not a number

    //kontrolní výpis
    console.log("Operand 1: " + op1);
    console.log("Operand 2: " + op2);
    console.log("Operace: " + operation);

    //promenna pro vysledek
    let vysledek_promenna;

    //kontrola vsstupu
    if((isNaN(op1))) || (isNaN(op2)){
            //pokud nejmene jeden operand je spatne
            vysledek_promenna = "Zadej dvě platná čísla, jinak nic nebude..";
        } else if((operation === "divide") && (op2 === 0)) {
        //mame oba operandy -> muzeme pocitat
        switch(operation){
            case "add":
                vysledek_promenna = op1 + op2;
                break;
            case "subtract":
                    vysledek_promenna = op1 - op2;
                    break;
            case "multiple":
                vysledek_promenna = op1 * op2;
                break;
            case "divide":
                    vysledek_promenna = op1 / op2;
                    break;
        }
    }

    //vypis vysledku
    document.getElementById("vysledek").innerText = vysledek_promenna;
}