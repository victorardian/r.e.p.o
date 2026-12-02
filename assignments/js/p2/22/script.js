const greetbutton = document.getElementById("greet");
const nameinput = document.getElementById("name");
let greetparagraph = document.getElementById("greeting");

greetbutton.addEventListener("click", function(){
    let value = nameinput.value;
    if (value == "") {
        greetparagraph.innerHTML = "type in your name first";
    }
    else {
        greetparagraph.innerHTML = "hello, " + value;
        nameinput.value = null;
    }
})