import { Input } from "./input.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

// ---- Game states ----
export const State = {
  MENU: "menu",
  PLAYING: "playing",
  WON: "won",
  LOST: "lost",
};

let state = State.MENU;
let lastTime = 0;

function setState(next) {
  state = next;
}

function update(dt) {
  if (state === State.MENU) {
    // Enter press panna game start
    if (Input.wasPressed("Enter")) setState(State.PLAYING);
  } else if (state === State.PLAYING) {
    // game logic will go here
    // temporary test keys: W = win, L = lose
    if (Input.wasPressed("KeyW")) setState(State.WON);
    if (Input.wasPressed("KeyL")) setState(State.LOST);
  } else if (state === State.WON || state === State.LOST) {
    if (Input.wasPressed("KeyR")) setState(State.PLAYING);
  }
  Input.endFrame();
}

function drawCenteredText(text, y, size, color) {
  ctx.fillStyle = color;
  ctx.font = `${size}px sans-serif`;
  ctx.textAlign = "center";
  ctx.fillText(text, canvas.width / 2, y);
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (state === State.MENU) {
    drawCenteredText("EMBER RHEOSTAT", 230, 48, "#ff7a1a");
    drawCenteredText("Press ENTER to start", 290, 22, "#ffd9a8");
  } else if (state === State.PLAYING) {
    drawCenteredText("PLAYING...", 270, 32, "#ffd9a8");
    drawCenteredText("(W = win test, L = lose test)", 310, 16, "#a87a55");
  } else if (state === State.WON) {
    drawCenteredText("YOU WIN!", 250, 48, "#7dff9a");
    drawCenteredText("Press R to restart", 300, 22, "#ffd9a8");
  } else if (state === State.LOST) {
    drawCenteredText("YOU LOST", 250, 48, "#ff4d4d");
    drawCenteredText("Press R to restart", 300, 22, "#ffd9a8");
  }
}

function loop(timestamp) {
  const dt = Math.min((timestamp - lastTime) / 1000, 0.05); // cap dt
  lastTime = timestamp;
  update(dt);
  draw();
  requestAnimationFrame(loop);
}

Input.init(canvas);
requestAnimationFrame(loop);