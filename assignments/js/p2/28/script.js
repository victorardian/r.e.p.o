const starterpokemon = [
    {
        name: "bulbasaur",
        type: "grass",
        powerlevel: 318
    },
    {
        name: "squirtle",
        type: "water",
        powerlevel: 314
    },
    {
        name: "charmander",
        type: "fire",
        powerlevel: 309
    }
];

const starterpokemonresulttext = document.getElementById("starterpokemonresult");
const starterpokemonbutton = document.getElementById("starterpokemonbutton");

starterpokemonbutton.addEventListener("click", function() {
    let random = Math.floor(Math.random() * 3); 
    starterpokemonresulttext.innerHTML = "name: " + starterpokemon[random].name + "<br>" + " " + "type: " + 
                                         starterpokemon[random].type + "<br>" + "powerlevel: " + starterpokemon[random].powerlevel;
});