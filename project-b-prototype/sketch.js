let images = [];
let sounds = [];
let doors = [];
let doorIndex = 0;
let clicksNeeded = 10;
let currentClicks = 0;
let totalClicks = 0;
let s = "Bro this must be very boring to you, Just stop."
//let leaderBoard = [];
//let nameInput;
//let saveBtn;
// Global SoftClicks settings
let pressStartTime = 0;
let minClickMs = 10;
//Door change recreation of animation:
let zooming = false;
let zoomScale = 1;
let zoomState = "none"
let totalDoors = 20;


async function setup() {
  //createCanvas(windowWidth, windowHeight);
  createCanvas(1000, 600);


  let imagePromises = [];
  let soundPromises = [];

  for (let i = 0; i < totalDoors; i++) {
    imagePromises.push(loadImage("assets/door" + i + ".png"));
    soundPromises.push(loadSound("assets/beat" + i + ".mp3"));
  }


  images = await Promise.all(imagePromises);
  sounds = await Promise.all(soundPromises);


  for (let i = 0; i < totalDoors; i++) {
    doors[i] = new Door(width / 2, height / 2, images[i], sounds[i]);
  }
}






// let saved = getItem("door_clicker_leaderboard")
//  if (saved) {
//   leaderBoard = saved;
// } else {
// leaderBoard
//   { name: "MASTER", score 600 },
//  { name: "KNOCKER", score: 250 },
//   { name: "ROOKIE", score: 50 }
// ];
// }
// }


function draw() {
  background(0, 0, 0);

  if (doors.length < totalDoors) return;





  let d = doors[doorIndex];
  if (!d) return;
  if (zoomState != "none") {
    if (zoomState == "disappear") {
      zoomScale -= 0.04;
      if (zoomScale <= 0) {
        doorIndex = (doorIndex + 1) % doors.length;
        zoomScale = 3.0;
        zoomState = "appear";
      }
    } else if (zoomState == "appear") {
      zoomScale -= 0.06;
      if (zoomScale <= 1) {
        zoomScale = 1;
        zoomState = "none";
      }
    }

    push();
    translate(width / 2, height / 2);
    scale(max(0, zoomScale));
    imageMode(CENTER);
    image(doors[doorIndex].img, 0, 0, doors[doorIndex].w, doors[doorIndex].h);
    pop();
  } else {
    d.display();
    d.checkMouse();
  }




  fill(255, 255, 255);
  textSize(32);
  textAlign(CENTER);
  textFont('Times New Roman')
  //text("Clicks: " + totalClicks, 120, 50);
  if (totalClicks >= 1000) {
    text("In life it may seem hard, but you proven that you are a warrior!", 500, 580);
  } else if (totalClicks >= 900) {
    text("They may be hard, but some positive talk can help you keep going", 500, 580);
  } else if (totalClicks >= 800) {
    text("These doors signify our tasks and journeys.", 500, 580);
  } else if (totalClicks >= 700) {
    text("Everytime things get harder or complicated, dont give up!", 500, 580);
  } else if (totalClicks >= 500) {
    text("Keep going, keep at it, don't give up!", 500, 580);
  } else if (totalClicks >= 460) {
    text("You're doing very good, it may seem not a lot but you move forward.", 500, 580);
  } else if (totalClicks >= 380) {
    text("You're a very hard worker, great job!", 500, 580);
  } else if (totalClicks >= 100) {
    text(s, 500, 580);
  }
}


function mouseReleased() {
  if (zoomState != "none") return; // Ignore clicks during zoom

  if (doors[doorIndex].isMouseInside()) {
    let holdDuration = millis() - pressStartTime;
    if (holdDuration >= minClickMs) {
      totalClicks++;
      currentClicks++;

      // Trigger transition for the current door, then move to the next
      if (currentClicks >= clicksNeeded) {
        currentClicks = 0;
        clicksNeeded = Math.floor(clicksNeeded * 1.5); // Each next door needs more clicks
        zoomState = "disappear";
        zoomScale = 1;
      }
    }
  }
}



if (currentClicks >= clicksNeeded) {
  currentClicks = 0;
  zooming = true;
  zoomScale = 1;
}





function mousePressed() {
  if (zoomState == "none" && doors[doorIndex].isMouseInside()) {
    pressStartTime = millis();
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
    this.knockedThisPress = false;
  }


  isMouseInside() {
    return (
      mouseX > this.x - this.w / 2 &&
      mouseX < this.x + this.w / 2 &&
      mouseY > this.y - this.h / 2 &&
      mouseY < this.y + this.h / 2);
  }
  // in  
  checkMouse() {
    if (this.isMouseInside()) {
      if (mouseIsPressed && millis() - pressStartTime >= minClickMs) {
        if (!this.knockedThisPress)
          scale(1.05); // +5%
        // knocking on the door;
        if (this.snd.isPlaying() == false) {
          this.snd.play();
        }
      }
    }
  }
  display() {
    push();
    translate(this.x, this.y);

    if (this.isMouseInside() && mouseIsPressed) {
      let held = millis() - pressStartTime;
      if (held >= minClickMs) {
        scale(1.05)
      } else {
        scale(0.97)
      }
    }
    fill(this.r, this.g, this.b);
    rectMode(CENTER);
    rect(0, 0, this.w, this.h);
    imageMode(CENTER);
    image(this.img, 0, 0, this.w, this.h);
    pop();
  }
}



