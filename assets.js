// assets
let backgroundImage;
let trail;
let bike;

// carregando assets
function preload() {
  backgroundImage = loadImage("assets/sunset-og.png");
  trail = loadImage("assets/trail-og.png");
  bike = loadImage("assets/bike-og.png");
}

function drawTrail() {
  image(trail, 0, 500, 1200, 552);
}