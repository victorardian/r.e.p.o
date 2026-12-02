const array = [
    "kingdom hearts ",
    "lua ",
    "team fortress 2 ",
    "games ",
    "cloverpit. "
];

const arrayshowertext = document.getElementById("arrayshower");

arrayshowertext.innerHTML = array[0] + array[4] + array;

const newarrayshowertext = document.getElementById("newarrayshower");

array[1] = "javascript ";

newarrayshowertext.innerHTML = array;
