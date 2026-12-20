const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

let lastTime = 0;

function update(dt) {
  // game logic will go here
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#ff7a1a";
  ctx.font = "32px sans-serif";
  ctx.fillText("Ember Rheostat", 330, 270);
}

function loop(timestamp) {
  const dt = (timestamp - lastTime) / 1000; // seconds
  lastTime = timestamp;
  update(dt);
  draw();
  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);