class Snake {

  constructor() {
    this.body = [];
    this.body[0] = createVector(0, 0);
    this.dir = createVector(0, 0);
    this.len = 1;
  }

  update() {
    let head = this.body[this.body.length - 1].copy();
    this.body.shift();
    head.x += this.dir.x;
    head.y += this.dir.y;
    this.body.push(head);

    // for (let i = 0; i < this.body.length; i++) {
    // this.body[0].x += this.dir.x;
    // this.body[0].y += this.dir.y;
  }

  grow() {
    let head = this.body[this.body.length - 1].copy();
    this.len++;
    this.body.push(head);
  }

  isDead() {
    let x = this.body[this.body.length - 1].x;
    let y = this.body[this.body.length - 1].y;
    if (x > w - 1 || x < 0 || y > h - 1 || h < 0) {
      return true;
    }

    for (let i = 0; i < this.body.length - 1; i++) {
      let part = this.body[i];
      if (part.x == x && part.y == y) {
        return true;
      }
    }
    return false;
  }

  eat(pos) {
    let x = this.body[this.body.length - 1].x;
    let y = this.body[this.body.length - 1].y;
    if (x == pos.x && y == pos.y) {
      this.grow();
      return true;
    } else {
      return false;
    }
  }

  show() {
    fill(0);
    noStroke();
    for (let i = 0; i < this.body.length; i++) {
      rect(this.body[i].x, this.body[i].y, 1, 1);
    }
  }
}