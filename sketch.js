/// config 
let handPoseConfig = {
  flipped: true
}

//// globals
let handPose;
let video;
let hands = [];


/// sketch
function preload() {
  handPose = ml5.handPose(handPoseConfig);
}

function setup() {
  // frameRate(3)
  createCanvas(640, 480);
  video = createCapture(VIDEO);
  video.size(640, 480);
  video.hide();
  handPose.detectStart(video, gotHands);

}

function draw() {
  background(220);
  // circle(mouseX,mouseY,10)
  console.log(hands)

  for (ii=0; ii<hands.length; ii++) {
    let hand = hands[ii]

    let indexTip = hand.index_finger_tip
    // console.log(indexTip)
    
    let thumbTip = hand.thumb_tip
    // console.log(thumbTip)
    // console.log(hand)
    
    let distance = dist(thumbTip.x, thumbTip.y, indexTip.x, indexTip.y)
    let mappedDistance = map(distance, 20,350, 100, 255)
    // console.log(distance)
    background(0,0,mappedDistance)

    fill(191, 200, 214)

    circle(thumbTip.x,thumbTip.y,30)
    circle(indexTip.x,indexTip.y, 20)
    


  }
}

function gotHands(results) {
  // Save the output to the hands variable
  hands = results;
}