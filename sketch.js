// assets
let backgroundImage;
let trail;
let bike;
let bikeShadow;

//bg code
let bgSpeedX = 0.3;
let bgPosX1 = 0;
let bgPosX2;

// trail code
let trailSpeedX = 10;
let trailPosX1 = 0;
let trailPosX2;

// bike code
let bikePosX = 0;
let bikePosY = 1;

function setup() {
  createCanvas(1200, 800);
  trailPosX2 = width;
  bgPosX2 = width;
}



// carregando assets
function preload() {
  backgroundImage = loadImage("assets/sunset-og.png");
  trail = loadImage("assets/trail-og.png");
  bike = loadImage("assets/bike-og.png");
  bikeShadow = loadImage("assets/shadow-og.png");
}



//background functions
function drawBG() {
  image(backgroundImage, bgPosX1, 0, width, height);
  image(backgroundImage, bgPosX2, 0, width, height);
}

function moveBG() {
  bgPosX1 += 0.1;
  bgPosX2 += 0.1;
  
  if (bgPosX1 >= width){
    bgPosX1 = -width + 0.1;
  } if (bgPosX2 >= width){
    bgPosX2 = -width + 0.1;
  }
}



// trail functions
function drawTrail() {
  image(trail, trailPosX1, 0, width, height);
  image(trail, trailPosX2, 0, width, height);
}

function moveTrail() {
  trailPosX1 += trailSpeedX;
  trailPosX2 += trailSpeedX;
  
  if (trailPosX1 >= width){
    trailPosX1 = -width + 10;
  } if (trailPosX2 >= width){
    trailPosX2 = -width + 10;
  }
}


// bike functions
function drawBike() {
  image(bike, bikePosX - 40, bikePosY, width, height);
  image(bikeShadow, bikePosX - 40, bikePosY + 3, width, height)
}

function moveBike() {
  bikePosY = 1 + (random(-1, 1));
  if (bikePosY >= 1) {
    bikePosY = 1;
  } if (bikePosY <= 0) {
    bikePosY = 1;
  }
}


function draw() {
  drawBG();
  moveBG();
  drawTrail();
  moveTrail();
  drawBike();
  moveBike();
}