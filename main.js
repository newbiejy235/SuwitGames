const dataState = ["gunting", "batu", "kertas"];

const player = document.getElementById("player");
const hasil = document.getElementById("hasil");
const computer = document.getElementById("computer");

function gameState(state) {
  const random = Math.floor(Math.random() * 3);
  if (random == 0 && state == "batu") {
    hasil.textContent = "win";

    computer.textContent = dataState[random];
  } else if (random == 1 && state == "kertas") {
    hasil.textContent = "win";

    computer.textContent = dataState[random]
  } else if (random == 2 && state == "gunting") {
    hasil.textContent = "win";

    computer.textContent = dataState[random]
  } else if (dataState[random] == state) {
    hasil.textContent = "seri";

    computer.textContent = dataState[random]
    
  } else {
    console.log("lose");
    hasil.textContent = "lose";
    
    computer.textContent = dataState[random]
  }
}

function userState(state) {
  if (state == "gunting") {
    gameState(state);

    player.textContent = dataState[0];
  }
  if (state == "batu") {
    gameState(state);
    player.textContent = dataState[1];
  }
  if (state == "kertas") {
    gameState(state);
    player.textContent = dataState[2];
  }
}
