// <<< Declare your variables here
let waterstart = 100
let watermiddle: number = 100 - waterstart
let waterbottom: number = 0 + watermiddle

function setup() {
    createCanvas(400, 430);
    background("white");
    textAlign(CENTER, CENTER);

    fill("midnightblue");
    textSize(32);
    text("Click to start", width / 2, height / 2);
}

function mouseClicked() {

    let watertop = 100 - watermiddle - waterbottom

    noStroke()
    fill("white")
    rect(0, 0, 500, 500)
    stroke("midnightblue");
    strokeWeight(4)
    noFill()
    rect(20, 20, 100, 100)
    rect(150, 150, 100, 100)
    rect(280, 280, 100, 100)

    noStroke()
    fill("lightgray")
    rect(140, 80, 50, 50)
    rect(270, 210, 50, 50)

    strokeWeight(2)
    stroke("midnightblue");
    textSize(32)
    fill("midnightblue")
    text("V", 165, 105)
    text("V", 295, 235)


    if (mouseX > 140 && mouseX < 190 && watertop > 0) {
        if (mouseY > 80 && mouseY < 130) {
            watermiddle = watermiddle + 10
            watertop = watertop - 10
        }
    }

    if (mouseX > 270 && mouseX < 320 && watermiddle > 0) {
        if (mouseY > 210 && mouseY < 260) {
            waterbottom = waterbottom + 10
            watermiddle = watermiddle - 10
        }
    }

    noStroke()
    fill("aqua")
    rect(120, 120, -100, -100 + watermiddle + waterbottom)
    rect(250, 250, -100, -100 + watertop + waterbottom)
    rect(380, 380, -100, -100 + watermiddle + watertop)

    textAlign(CENTER, CENTER)
    strokeWeight(1)
    fill("midnightblue")
    text(watertop, 70, 140)
    text(watermiddle, width / 2, height / 2 + 55)
    text(waterbottom, 330, 400)



}
