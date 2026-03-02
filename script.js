let nomeCor = document.getElementById("nomeCor");

// lista de cores
let cores = [
  { nome: "Vermelho", rgb: "rgb(255,0,0)" },
  { nome: "Verde", rgb: "rgb(0,255,0)" },
  { nome: "Azul", rgb: "rgb(0,0,255)" },
  { nome: "Amarelo", rgb: "rgb(255,255,0)" },
  { nome: "Roxo", rgb: "rgb(128,0,128)" }
];

let indice = 0;

document.addEventListener("keydown", function(e) {

  console.log("Tecla pressionada:", e.key);

  let tecla = e.key.toLowerCase();

  // remover cor
  if (tecla === "x") {
    document.body.style.backgroundColor = "";
    nomeCor.innerHTML = "";
  }

  // modo escuro
  else if (tecla === "n") {
    document.body.style.backgroundColor = "black";
    document.body.style.color = "white";
  }

  // modo claro
  else if (tecla === "d") {
    document.body.style.backgroundColor = "white";
    document.body.style.color = "black";
  }

  // r, g, b, y, p mudam para próxima cor
  else if (
    tecla === "r" ||
    tecla === "g" ||
    tecla === "b" ||
    tecla === "y" ||
    tecla === "p"
  ) {

    indice++;
    if (indice >= cores.length) {
      indice = 0;
    }

    document.body.style.backgroundColor = cores[indice].rgb;

    nomeCor.innerHTML = cores[indice].nome;

    console.log("RGB aplicado:", cores[indice].rgb);
  }

});