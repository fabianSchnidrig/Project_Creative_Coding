function setup() {
  createCanvas(400, 400);
  background(235);
  rectMode(CENTER);
  noFill();
  stroke(0, 80);

  for (let i = 0; i < 20; i++) {
    let size = random(30, 220);
    let x = width / 2 + random(-25, 25);
    let y = height / 2 + random(-25, 25);

    rect(x, y, size, size);
  }
}