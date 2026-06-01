const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const goal = {
  left: 250,
  right: 450,
  y: 80,
};

const ball = {
  x: 350,
  y: 360,
  vx: 0,
  vy: 0,
  radius: 10,
  moving: false,
};

const keeper = {
  x: 320,
  y: 95,
  width: 80,
  height: 20,
};

let playerPrediction = null;
let shotDirection = null;
let shotActive = false;
let result = "";

function startShot(direction) {
  if (shotActive) return;

  const speed = 7;

  let angle;

  if (direction === "left") angle = -Math.PI / 2 - 0.25;
  else angle = -Math.PI / 2 + 0.25;

  ball.vx = Math.cos(angle) * speed;
  ball.vy = Math.sin(angle) * speed;

  ball.moving = true;
  shotActive = true;
}

function updateBall() {
  if (!shotActive) return;

  // 1. Ball travels
  ball.x += ball.vx;
  ball.y += ball.vy;

  // 2. Check collision with keeper
  if (checkKeeperCollision()) {
    handleKeeperSave();
    return;
  }

  // 3. Check goal line
  if (ball.y <= goal.y) {
    evaluateGoal();
    stopShot();
    return;
  }

  // 4. Stop if ball returned to bottom
  if (ball.y > 380) {
    stopShot();
  }
}

function checkKeeperCollision() {
  if (
    ball.x > keeper.x &&
    ball.x < keeper.x + keeper.width &&
    ball.y - ball.radius <= keeper.y + keeper.height &&
    ball.y > keeper.y
  ) {
    return true;
  }

  return false;
}

function handleKeeperSave() {
  ball.vy = Math.abs(ball.vy) * 0.6;
  ball.vx *= 0.3;

  result = "Saved by goalkeeper";

  console.log(result);
}

function evaluateGoal() {
  if (ball.x >= goal.left && ball.x <= goal.right) {
    result = "GOAL!";
  } else {
    result = "Missed the post";
  }

  console.log(result);
}

function stopShot() {
  shotActive = false;
  ball.moving = false;

  setTimeout(resetBall, 1000);
}

function stopShot() {
  shotActive = false;
  ball.moving = false;

  setTimeout(resetBall, 1000);
}
