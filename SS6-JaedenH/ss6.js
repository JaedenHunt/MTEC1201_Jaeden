//Jaeden Hunt
//Foods 
//Move left to right to change size, click to change item & bg color

let apple 
let choc 
let celery
let carrot
let avc
let foods
let colors
let index = 0

function setup() {
createCanvas(600, 600)
foods = [apple, choc, carrot, celery, avc]
colors = ["blue", "red", "orange", "green", "purple"]
} 

function preload(){
    apple = loadImage("apple.png")
    choc = loadImage("choc.png")
    avc = loadImage("avc.webp")
    carrot = loadImage("carrot.png")
    celery = loadImage("celery.png")
}

function draw() { 
    let y = 0
    background(colors[index])

while (y < 600) {
    for (let x = 0; x < 600; x = x + 120) {
image(foods[index], x, y, mouseX / 10, mouseX / 10)


}
  y = y + 120
    }
}

function mousePressed() {
    index = index + 1

    if (index >= foods.length) {
        index = 0
        }
}