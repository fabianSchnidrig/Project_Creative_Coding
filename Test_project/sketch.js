function setup() {
  createCanvas(1000, 1000);
  background(255);

  stroke(0);
  strokeWeight(2); 

  let size = 100;

  for (let x = 0; x < width; x += size) {
    for (let y = 0; y < height; y += size) {

      let r = random();

      if (r < 0.5) {
        line(x, y, x + size, y + size);
      } else {
        line(x + size, y, x, y + size);
      }

    }
  }

 
}