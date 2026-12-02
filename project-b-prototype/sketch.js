let images = [];
let sounds = [];
let doors = [];
let doorIndex = 1;
let clicksNeeded = 10;
let currentClicks = 0;
let totalClicks = 0;
let s = "Bro this must be very boring to you, Just stop. "






async function setup() {
  //createCanvas(windowWidth, windowHeight);
  createCanvas(1000, 600);

  images[0] = await loadImage("assets/door0.png");
  images[1] = await loadImage("assets/door1.png");
  images[2] = await loadImage("assets/door2.png");
  images[3] = await loadImage("assets/door3.png");
  images[4] = await loadImage("assets/door4.png");
  images[5] = await loadImage("assets/door5.png");
  images[6] = await loadImage("assets/door6.png");

  sounds[0] = await loadSound("assets/beat0.mp3");
  sounds[1] = await loadSound("assets/beat1.mp3");
  sounds[2] = await loadSound("assets/beat2.mp3");
  sounds[3] = await loadSound("assets/beat3.mp3");
  sounds[4] = await loadSound("assets/beat4.mp3");
  sounds[5] = await loadSound("assets/beat5.mp3");
  sounds[6] = await loadSound("assets/beat6.mp3");


  doors[0] = new Door(width / 2, height / 2, images[0], sounds[0]);
  doors[1] = new Door(width / 2, height / 2, images[1], sounds[1]);
  doors[2] = new Door(width / 2, height / 2, images[2], sounds[2]);
  doors[3] = new Door(width / 2, height / 2, images[3], sounds[3]);
  doors[4] = new Door(width / 2, height / 2, images[4], sounds[4]);
  doors[5] = new Door(width / 2, height / 2, images[5], sounds[5]);
  doors[6] = new Door(width / 2, height / 2, images[6], sounds[6]);
}

function draw() {
  background(220);
  let d = doors[doorIndex];
  d.display();
  d.checkMouse();
  fill(0);
  textSize(32);
  textAlign(CENTER);

  text("Clicks: " + totalClicks, 120, 50);
  if (totalClicks >= 500) { //Positiv Response 
    text("Oh ok, a hard worker here.", 500, 100);
  } else if (totalClicks >= 100) { //Negative Response
    text(s, 500, 500);
    if (totalClicks >= 600) {
      text("Your a very hard worker, great job!")
    }
  }
}






function mouseReleased() {
  totalClicks++;
  currentClicks++;
  if (currentClicks >= clicksNeeded) {
    currentClicks = 0;
    doors.push(doors.splice(0, 1)[0]);
    clicksNeeded += 10;
  }
}








// class: unique, singular, starting with capital letter
class Door {
  constructor(x, y, img, snd) {
    this.x = x;
    this.y = y;
    this.w = 200;
    this.h = 400;
    this.img = img;
    this.snd = snd;
    //
    this.r = random(255);
    this.g = random(255);
    this.b = random(255);
  }

  checkMouse() {
    if (
      mouseX > this.x - this.w / 2 &&
      mouseX < this.x + this.w / 2 &&
      mouseY > this.y - this.h / 2 &&
      mouseY < this.y + this.h / 2
    ) {
      // in
      if (mouseIsPressed) {
        this.r = random(255);
        this.g = random(255);
        this.b = random(255);
        // knocking on the door;
        if (this.snd.isPlaying() == false) {
          this.snd.play();
        }

      }
    } else {
      // out
    }
  }



  display() {
    push();
    translate(this.x, this.y);
    if (mouseIsPressed) {
      scale(1.05); // +5%
      console.log()
    }
    fill(this.r, this.g, this.b);
    rectMode(CENTER);
    rect(0, 0, this.w, this.h);

    imageMode(CENTER);
    // tint(this.r, this.g, this.b);
    image(this.img, 0, 0, this.w, this.h);


    pop();
  }
}






