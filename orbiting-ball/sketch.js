let angle = 0;
let speed = 0.02;
let isPaused = false;

let orbitRadius = 120;
let baseSize = 50;
let sizeChange = 20;

function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(30);

  let ballX = width / 2 + orbitRadius * cos(angle);
  let ballY = height / 2 + orbitRadius * sin(angle);

  let ballSize = baseSize + sizeChange * sin(angle * 3);

  fill(255, 200, 0);
  circle(ballX, ballY, ballSize);

  fill(255);
  textSize(14);
  text("UP arrow: faster", 10, 20);
  text("DOWN arrow: slower", 10, 40);
  text("SPACE: pause or play", 10, 60);

  if (!isPaused) {
    angle = angle + speed;
  }
}

function keyPressed() {
  if (keyCode === UP_ARROW) {
    speed = speed + 0.01;
  }
  if (keyCode === DOWN_ARROW) {
    speed = max(speed - 0.01, 0);
  }
  if (key === ' ') {
    isPaused = !isPaused;
  }
  return false;
}
