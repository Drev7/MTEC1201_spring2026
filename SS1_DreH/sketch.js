
// Dre. H
// "Pixel Heart"
// Summary: The concept I'm planning to explore is showcasing the simplicity and beauty of pixel art while also implementing some interactive, game-like elements elements. This first sketch will most likely be the base for the final product.

function setup() {
  createCanvas(1000, 1000);
  background(0, 0, 0);
rectMode(CENTER);
}

function draw() {
  // Outer red squares
  fill(255, 0, 0);
stroke(255, 255, 255);
strokeWeight(4);  
rect(500, 500, 100, 100);
rect(400, 400, 100, 100);
rect(300, 300, 100, 100);
rect(200, 200, 100, 100);
rect(200, 100, 100, 100);
rect(300, 0, 100, 100);
rect(400, 0, 100, 100);
rect(500, 100, 100, 100);
rect(600, 400, 100, 100);
rect(700, 300, 100, 100);
rect(800, 200, 100, 100);
rect(800, 100, 100, 100);
rect(700, 0, 100, 100);
rect(600, 0, 100, 100);

// Inner green squares
fill(0, 255, 0);
stroke(255, 255, 255);
strokeWeight(4);  
rect(500, 400, 100, 100);
rect(400, 300, 100, 100);
rect(600,300, 100, 100);
rect(300, 200, 100, 100);
rect(300, 100, 100, 100);
rect(700, 200, 100, 100);
rect(700, 100, 100, 100);

// Inner blue squares
fill(0, 0, 255);
stroke(255, 255, 255);
strokeWeight(4);  
rect(500, 300, 100, 100);
rect(500, 200, 100, 100);
rect(600,200, 100, 100);
rect(400, 200, 100, 100);
rect(400, 100, 100, 100);
rect(600, 100, 100, 100);

// Pointer triangle
fill(0, 0, 0);
stroke(255, 255, 255);
strokeWeight(6);  
triangle(500, 600, 450, 700, 550, 700);

// Pointer circle
fill(0, 0, 0);
stroke(255, 255, 255);
strokeWeight(6);  
ellipse(500, 750, 100, 100);
}
