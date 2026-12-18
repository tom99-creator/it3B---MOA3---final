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
//tagy si vytahneme do konstant
//najdme a vytahneme si do konstanty prepinac
const prepinac = document.getElementById("RingSwitch");
//najdeme si vytahneme si do konstanty obrazek
const obrazek = document.getElementById("RingStatic");

//pridani posluchace na udalost (zmena)
prepinac.addEventListener("change", prepniObrazek); // zajímá mě jen změna, když se něco změní --> vykoná funkci prepniObrazek

//funkce, ktea se spusti pri zmene
function prepniObrazek(event){
    //kdyz se program dostane sem -> urcite nastala nejaka zmena na prepinaci
    //zjistime jaka je zmena
        if (prepinac.checked) {
            //kdyz to spadne sem, tak to bylo z OFF -> ON
                    obrazek.src = "TheOneRing02.png";
                    obrazek.style.width = "500px";
        } else {
            //kdyz to spadne sem, tak to bylo z ON -> OFF
            obrazek.src = "TheOneRing01.png"
            obrazek.style.height = "300px";

        }
}