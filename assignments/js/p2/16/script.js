const listener = document.getElementById("eventlistener");
const background = document.getElementById("backgroundlistener");
let none = 1;

listener.addEventListener("click", function() {
    if (none == 2) {
        listener.innerHTML = "doeg"
        listener.style.color = "white";
        none = 1;
        background.style.backgroundColor = "darkblue";
    }
    else if (none == 1) {
        listener.innerHTML = "hallo";
        listener.style.color = "black";
        none = 2;
        background.style.backgroundColor = "yellow";
    }
})