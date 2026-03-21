/* MATRIX BACKGROUND */

const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

canvas.height = window.innerHeight;
canvas.width = window.innerWidth;

const letters = "01";
const fontSize = 16;
const columns = canvas.width/fontSize;

const drops = [];

for(let x=0;x<columns;x++)
drops[x]=1;

function draw(){

ctx.fillStyle="rgba(0,0,0,0.05)";
ctx.fillRect(0,0,canvas.width,canvas.height);

ctx.fillStyle="#00ff41";
ctx.font=fontSize+"px monospace";

for(let i=0;i<drops.length;i++){

const text=letters.charAt(Math.floor(Math.random()*letters.length));

ctx.fillText(text,i*fontSize,drops[i]*fontSize);

if(drops[i]*fontSize>canvas.height && Math.random()>0.975)
drops[i]=0;

drops[i]++;

}

}

setInterval(draw,33);


/* NAME TYPING */

const nameText = "Kaushik Reddy";
const questionText = "Which one do you choose?";
const nameEl = document.getElementById("nameTyping");
const questionEl = document.getElementById("questionTyping");
nameEl.textContent = "";
if (questionEl) {
    questionEl.textContent = "";
}

let iName = 0;
let iQuestion = 0;

function typeName() {
    if(iName < nameText.length) {
        nameEl.textContent += nameText.charAt(iName);
        iName++;
        setTimeout(typeName, 100);
    } else {
        setTimeout(typeQuestion, 300); // slight pause before typing question
    }
}

function typeQuestion() {
    if(questionEl && iQuestion < questionText.length) {
        questionEl.textContent += questionText.charAt(iQuestion);
        iQuestion++;
        setTimeout(typeQuestion, 80);
    }
}

typeName();