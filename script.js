var canvas = document.querySelector("#game-view");
canvas.width = innerWidth;
canvas.height = innerHeight;
var c = canvas.getContext("2d");

var fpsView = document.querySelector("#fps-view #here");
let frameCount = 0;
let lastFpsUpdate = 0;
let lastTime;
let fps = 0;

var player = {
  position: {
    x: 400,
    y: 200,
  },
  speed: 1000, // in pixels/second
  radius: 100,
};

var velocity = {
  x: 0,
  y: 0,
};

var keybinds = {
  w: false,
  a: false,
  s: false,
  d: false,
};

function animate(time) {
  requestAnimationFrame(animate);

  // fps
  const deltaMs = time - lastTime;
  lastTime = time;
  const dt = deltaMs / 1000;

  frameCount++;
  if (time - lastFpsUpdate >= 1000) {
    fps = frameCount;
    frameCount = 0;
    lastFpsUpdate = time;
  }

  fpsView.innerHTML = fps;

  c.clearRect(0, 0, innerWidth, innerHeight);

  // draw
  c.fillStyle = "#A020F0";
  c.fillRect(0, 0, innerWidth, innerHeight);

  c.fillStyle = "#ff0000";
  c.strokeStyle = "#000000";
  //   c.lineWidth = 2;
  //   c.strokeRect(50, 50, 100, 100);

  //   c.beginPath();
  //   c.rect(100, 200, 100, 100);
  //   c.fill();
  //   c.stroke();

  c.beginPath();
  c.arc(player.position.x, player.position.y, player.radius, 0, 2 * Math.PI);
  c.fill();
  c.stroke();

  velocity.x = 0;
  velocity.y = 0;

  if (keybinds.a) velocity.x -= 1;
  if (keybinds.d) velocity.x += 1;
  if (keybinds.w) velocity.y -= 1;
  if (keybinds.s) velocity.y += 1;

  const length = Math.hypot(velocity.x, velocity.y);

  if (length > 0) {
    const scale = (player.speed * dt) / length;
    velocity.x *= scale;
    velocity.y *= scale;
  }

  let nextX = player.position.x + velocity.x;
  let nextY = player.position.y + velocity.y;

  nextX = Math.max(player.radius, Math.min(innerWidth - player.radius, nextX));
  nextY = Math.max(player.radius, Math.min(innerHeight - player.radius, nextY));

  player.position.x = nextX;
  player.position.y = nextY;
}

addEventListener("resize", () => {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
});
addEventListener("keydown", (e) => {
  if (keybinds.hasOwnProperty(e.key)) keybinds[e.key] = true;
});
addEventListener("keyup", (e) => {
  if (keybinds.hasOwnProperty(e.key)) keybinds[e.key] = false;
});

animate();
