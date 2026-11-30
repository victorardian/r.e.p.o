const listener = document.getElementById("divlistener");

listener.addEventListener("mouseover", function() {
    listener.style.backgroundColor = "yellow";
    listener.style.border = "2px solid black";
    listener.innerHTML = "nice hover!"
})

listener.addEventListener("mouseout", function() {
    listener.style.backgroundColor = "blue";
    listener.style.border = "none";
    listener.innerHTML = null;
})