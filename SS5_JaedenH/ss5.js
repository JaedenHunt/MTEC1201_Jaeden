//Jaeden Hunt
//Apples & Chocolate 
//Move left to right to change size, click to change item & bg color

let apple 
let choc 

function setup() {
createCanvas(600, 600)
} 

function preload(){
    apple = loadImage("apple.png")
    choc = loadImage ("choc.png")
}

function draw() { 
    let y = 0

    if (mouseIsPressed) {
        background(150, 40, 40)
    }
    else {
        background(0, 30, 250)
    }

while (y < 600) {
    for (let x = 0; x < 600; x = x + 120) {
if (mouseIsPressed) {
    image(choc, x, y, mouseX / 10, mouseX / 10)
} else {
    image(apple, x, y, mouseX / 10, mouseX / 10)
}

}
    y = y + 120
}
}