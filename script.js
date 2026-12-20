const red = document.getElementById("red")
const yellow = document.getElementById("yellow")
const green = document.getElementById("green")
const blue = document.getElementById("blue")

let redIsRed = false
let yellowisYellow = false
let greenIsGreen = false
let blueIsBlue = false
red.addEventListener('click', () => {
    redIsRed = !redIsRed
    red.style.backgroundColor = redIsRed ? "red" : "white"
})

yellow.addEventListener( 'click', () => {
    yellowisYellow = !yellowisYellow
    yellow.style.backgroundColor = yellowisYellow ? "yellow" : "white"
})

green.addEventListener('click' , () => {
    greenIsGreen = !greenIsGreen;
    green.style.backgroundColor = greenIsGreen ? "green" : "white";
})

blue.addEventListener('click' ,  () => {
    blueIsBlue = !blueIsBlue;
    blue.style.backgroundColor  = blueIsBlue ? "blue" : "white";
})

const output = document.getElementById("output")
const button = document.getElementById("button")
const search = document.getElementById("name")

function display(){
    output.textContent = search.value
}

button.addEventListener('click', display);