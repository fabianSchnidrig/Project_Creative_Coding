function setup() {
  createCanvas(600, 600);
  background(255);

  noStroke();

  let size = 30;

  for (let x = 0; x <= width; x += size) {
    for (let y = 0; y <= height; y += size) {

      let dotSize = random(4, 32);
      let gray = random([0, 70, 140, 200, 235]);

      fill(gray);
      circle(x, y, dotSize);
    }
  }

  noLoop();
}