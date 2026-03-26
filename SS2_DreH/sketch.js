// Dre. H
// "Red + Blue Go BOOM!"
// INSTRUCTIONS: Use you mouse which the blue circle follows, and click on the red circle to make a purple blast that grows bigger and bigger.

// Variables.
let teal;
let crimson;
let BlastSize = 100;
let clicked = false;

// Setup and values for colors.
function setup() {
  createCanvas(1000, 1000);
  teal = color(31, 240, 188);
  crimson = color(220, 20, 60);
}

// Blue circle follows the mouse, other circle stays red unlss clicked on.
function draw() {
  background(255,255,255);
  fill(teal);
  stroke(14, 77, 58);
  strokeWeight(5);
  circle(mouseX, mouseY, 100);

  if (clicked) {
    BlastSize += 5;
    fill(127, 0, 255)
    stroke(10, 10, 255);
    strokeWeight(10);

} else {
    fill(crimson);
    stroke(107, 10, 29);
    strokeWeight(5);
  }
  circle(500, 500, BlastSize);
}

// The mouse click is only true if close enough to the red circle.
function mousePressed() {
  let d = dist(mouseX, mouseY, 500, 500);
  if (d < BlastSize / 2) {
    clicked = true;
  }
}

  
  


