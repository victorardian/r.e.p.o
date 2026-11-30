let pizzas = 0
const pizzatotaltext = document.getElementById("pizzatotal");

function incrementpizza() {
    pizzas += 1;
    pizzatotaltext.innerHTML = pizzas;
    if (pizzas >= 5 & pizzas < 10) {
        pizzatotaltext.innerHTML = pizzas + " starting to look like something";
        pizzatotaltext.style.color = "orange";
    }
    else if (pizzas >= 10 & pizzas < 20) {
        pizzatotaltext.innerHTML = pizzas + " you won";
        pizzatotaltext.style.color = "green";
    }
    else if (pizzas >= 20) {
        pizzatotaltext.innerHTML = pizzas + " klasse traktatie";
        pizzatotaltext.style.color = "blue";
    }
    else if (pizzas <= 0) {
        pizzas = 0;
    }
}

function reset() {
    pizzas = 0;
    pizzatotaltext.innerHTML = pizzas;
    pizzatotaltext.style.color = "black";
}