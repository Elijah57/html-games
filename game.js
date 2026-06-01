const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const goal = {
  left: 250,
  right: 450,
  y: 80,
};

let score = 0;

const ball = {
  x: 350,
  y: 360,
  radius: 10,
  vx: 0,
  vy: 0,
  moving: false,
};

const keeper = {
  x: 330,
  y: 90,
  width: 70,
  height: 20,
  speed: 4,
  target: 330,
};

let playerPrediction = null;
let shotDirection = null;

function resetBall() {
  ball.x = 350;
  ball.y = 360;
  ball.vx = 0;
  ball.vy = 0;
  ball.moving = false;
}

function randomShot() {
  const r = Math.random();

  if (r < 0.4) return "left";
  if (r < 0.8) return "right";

  return "miss";
}

function moveKeeperTarget() {
  const positions = [
    goal.left,
    350 - keeper.width / 2,
    goal.right - keeper.width,
  ];

  keeper.target = positions[Math.floor(Math.random() * positions.length)];
}

function predict(side) {
  if (ball.moving) return;

  playerPrediction = side;

  shotDirection = randomShot();

  moveKeeperTarget();

  ball.vy = -6;

  if (shotDirection === "left") ball.vx = -3;
  if (shotDirection === "right") ball.vx = 3;
  if (shotDirection === "miss") {
    ball.vx = Math.random() < 0.5 ? -6 : 6;
  }

  ball.moving = true;
}

function updateBall() {
  if (!ball.moving) return;

  ball.x += ball.vx;
  ball.y += ball.vy;

  if (ball.y <= goal.y) {
    ball.moving = false;
    evaluateShot();
    setTimeout(resetBall, 1200);
  }
}

function updateKeeper() {
  if (keeper.x < keeper.target) keeper.x += keeper.speed;
  else if (keeper.x > keeper.target) keeper.x -= keeper.speed;
}

function evaluateShot() {
  const resultText = document.getElementById("result");

  if (shotDirection === "miss") {
    resultText.innerText = "Missed the goal!";
    return;
  }

  const keeperSide =
    keeper.x < 300 ? "left" : keeper.x > 380 ? "right" : "center";

  if (keeperSide === shotDirection) {
    resultText.innerText = "Goalkeeper Saved!";
    return;
  }

  if (playerPrediction === shotDirection) {
    score++;
    document.getElementById("score").innerText = "Score: " + score;
    resultText.innerText = "Correct Prediction! GOAL!";
  } else {
    resultText.innerText = "Goal, but wrong prediction";
  }
}

function drawGoal() {
  ctx.strokeStyle = "white";
  ctx.lineWidth = 4;

  ctx.beginPath();
  ctx.moveTo(goal.left, goal.y);
  ctx.lineTo(goal.right, goal.y);
  ctx.stroke();
}

function drawKeeper() {
  ctx.fillStyle = "blue";
  ctx.fillRect(keeper.x, keeper.y, keeper.width, keeper.height);
}

function drawBall() {
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
  ctx.fillStyle = "white";
  ctx.fill();
}

// function draw() {
//   ctx.clearRect(0, 0, canvas.width, canvas.height);

//   drawGoal();
//   drawKeeper();
//   drawBall();
// }

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawField();
  drawGoalNet();
  drawGoalPost();
  drawKeeper();
  drawBall();
}
function gameLoop() {
  updateBall();
  updateKeeper();
  draw();

  requestAnimationFrame(gameLoop);
}

gameLoop();

function drawField() {
  // grass stripes
  for (let i = 0; i < canvas.height; i += 40) {
    ctx.fillStyle = i % 80 === 0 ? "#3c9d3c" : "#2e8b57";
    ctx.fillRect(0, i, canvas.width, 40);
  }

  ctx.strokeStyle = "white";
  ctx.lineWidth = 3;

  // penalty box
  ctx.strokeRect(220, 60, 260, 120);

  // goal area
  ctx.strokeRect(280, 60, 140, 60);

  // penalty spot
  ctx.beginPath();
  ctx.arc(350, 230, 4, 0, Math.PI * 2);
  ctx.fillStyle = "white";
  ctx.fill();
}

function drawGoalPost() {
  ctx.strokeStyle = "white";
  ctx.lineWidth = 6;

  // top bar
  ctx.beginPath();
  ctx.moveTo(goal.left, goal.y);
  ctx.lineTo(goal.right, goal.y);
  ctx.stroke();

  // left post
  ctx.beginPath();
  ctx.moveTo(goal.left, goal.y);
  ctx.lineTo(goal.left, goal.y + 50);
  ctx.stroke();

  // right post
  ctx.beginPath();
  ctx.moveTo(goal.right, goal.y);
  ctx.lineTo(goal.right, goal.y + 50);
  ctx.stroke();
}
function drawGoalNet() {
  ctx.strokeStyle = "rgba(255,255,255,0.3)";
  ctx.lineWidth = 1;

  for (let i = goal.left; i <= goal.right; i += 10) {
    ctx.beginPath();
    ctx.moveTo(i, goal.y);
    ctx.lineTo(i, goal.y + 50);
    ctx.stroke();
  }

  for (let j = goal.y; j <= goal.y + 50; j += 10) {
    ctx.beginPath();
    ctx.moveTo(goal.left, j);
    ctx.lineTo(goal.right, j);
    ctx.stroke();
  }
}
