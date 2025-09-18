let snake;
let res = 10;
let food;
let w;
let h;

function setup() {
  createCanvas(400, 400);
  w = floor(width / res);
  h = floor(height / res);
  frameRate(6);
  snake = new Snake();
  food = createVector();
  foodLocation();

}

function foodLocation() {
  let x = floor(random(w));
  let y = floor(random(h));
  food = createVector(x, y);
}

function draw() {
  scale(res);
  background(255);
  if (snake.eat(food)) {
    foodLocation();
  }
  snake.update();
  snake.show();

  noStroke();
  fill(0, 255, 150);
  rect(food.x, food.y, 1, 1);
  
  if (snake.isDead()) {
    print("You died");
    background(150, 50, 0);
    noLoop();
  }
}


function keyPressed() {
  if (keyCode === LEFT_ARROW) {
    snake.dir.x = -1;
    snake.dir.y = 0;
  } else if (keyCode === RIGHT_ARROW) {
    snake.dir.x = 1;
    snake.dir.y = 0;
  } else if (keyCode === UP_ARROW) {
    snake.dir.y = -1;
    snake.dir.x = 0;
  } else if (keyCode === DOWN_ARROW) {
    snake.dir.y = 1;
    snake.dir.x = 0;
  }
}