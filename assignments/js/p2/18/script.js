const listener = document.getElementById("passwordlistener");
const validator = document.getElementById("paragraphvalidator");

listener.addEventListener("input", (event) => {
    let inputlength = event.target.value.length;
    if (inputlength >= 6) {
        validator.innerHTML = "strong password. password length = " + inputlength;
        validator.style.color = "green";
    }
    else {
        validator.innerHTML = "not enough. password length = " + inputlength;
        validator.style.color = "red";
    }
})