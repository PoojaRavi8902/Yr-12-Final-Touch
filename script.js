/* =====================================
SHOW / HIDE ANSWERS
===================================== */

function reveal(id){

let x = document.getElementById(id)

if(x.style.display === "none" || x.style.display === ""){
x.style.display = "block"
}
else{
x.style.display = "none"
}

}


/* =====================================
MARK LESSON COMPLETE
===================================== */

function markDone(lesson){

localStorage.setItem(lesson,"done")

updateProgress()

alert("Lesson marked complete!")

}


/* =====================================
PROGRESS TRACKER
===================================== */

function updateProgress(){

let totalLessons = 12
let completed = 0

for(let i = 1; i <= totalLessons; i++){

if(localStorage.getItem("lesson"+i) === "done"){
completed++

let card = document.getElementById("lesson"+i)
if(card){
card.innerHTML += " ✔ Completed"
}

}

}

let percent = Math.round((completed/totalLessons)*100)

let bar = document.getElementById("progressBar")

if(bar){
bar.style.width = percent + "%"
bar.innerHTML = percent + "%"
}

}

/* =====================================
BINARY CONVERTER
===================================== */

function convertBinary(){

let input = document.getElementById("binaryInput")

if(!input) return

let binary = input.value

let output = document.getElementById("decimalOutput")

let decimal = parseInt(binary,2)

if(isNaN(decimal)){
output.innerText = "Invalid binary number"
}
else{
output.innerText = "Decimal value: " + decimal
}

}


/* =====================================
QUIZ CHECKER
===================================== */

function checkAnswer(question,correct){

let selected = document.querySelector('input[name="'+question+'"]:checked')

let result = document.getElementById(question + "Result")

if(!selected){
result.innerHTML = "Please select an answer"
return
}

if(selected.value === correct){
result.innerHTML = "✔ Correct"
result.style.color = "green"
}
else{
result.innerHTML = "✘ Incorrect"
result.style.color = "red"
}

}


/* =====================================
SVG ANIMATION
===================================== */

function animateDiagrams(){

let elements = document.querySelectorAll(".animate-step")

elements.forEach((el,i)=>{

setTimeout(function(){

el.style.opacity = 1
el.style.transform = "translateY(0)"

}, i*400)

})

}


/* =====================================
RUN WHEN PAGE LOADS
===================================== */

window.onload = function(){

updateProgress()
animateDiagrams()

}