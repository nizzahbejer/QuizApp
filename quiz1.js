// Questions
const questions = [
    { q: "Which part of the computer is considered the 'brain'?", a: ["Hard Drive","CPU","Monitor","Keyboard"], c:1 },
    { q: "What does RAM stand for?", a:["Random Access Memory","Readable Active Machine","Rapid Action Module","Ready Access Mode"], c:0 },
    { q: "Which device is used to display visual output?", a:["Keyboard","Mouse","Monitor","Scanner"], c:2 },
    { q: "What component stores long-term data?", a:["RAM","Hard Drive","CPU","GPU"], c:1 },
    { q: "Which port is commonly used for USB devices?", a:["HDMI","USB-A","VGA","Ethernet"], c:1 },
    { q: "Which part handles graphics?", a:["GPU","PSU","SSD","RAM"], c:0 },
    { q: "What is the keyboard?", a:["Output device","Storage device","Input device","Power device"], c:2 },
    { q: "Which is an output device?", a:["Mouse","Printer","Microphone","Webcam"], c:1 },
    { q: "Which storage device is fastest?", a:["SSD","HDD","CD-ROM","Floppy Disk"], c:0 },
    { q: "What does PSU do?", a:["Stores data","Converts electricity","Displays images","Wi-Fi"], c:1 }
];

let current = 0;
let score = 0;
let userAnswers = [];
let canAnswer = true;
let history = [];





// Load question
function loadQuestion(){
    document.getElementById("nextBtn").style.display="none";
    const qBox = document.getElementById("question-box");
    const cBox = document.getElementById("choices");

    qBox.innerHTML = questions[current].q;
    cBox.innerHTML = "";
    canAnswer = true;

    const shuffled = questions[current].a.map((c,i)=>({c,i})).sort(()=>Math.random()-0.5);

    shuffled.forEach(obj=>{
        const div = document.createElement("div");
        div.className="choice";
        div.innerText=obj.c;
        div.dataset.index = obj.i; // store original index
        div.onclick=()=>selectAnswer(div, obj.i);
        cBox.appendChild(div);
    });
}






// Select answer
function selectAnswer(element,index){
    if(!canAnswer) return;
    canAnswer=false;

    const choices = document.querySelectorAll(".choice");
    const correctIndex = questions[current].c;

    userAnswers[current] = index;






    // Mark all choices disabled
    choices.forEach(c=>{
        c.classList.add("disabled");
        const originalIndex = Number(c.dataset.index);

        if(originalIndex === correctIndex) {
            c.classList.add("correct"); // Always show correct answer in GREEN
        }
    });

    if(index === correctIndex){
        element.classList.add("correct");
        score++;
        confetti({ particleCount: 100, spread: 70, origin:{y:0.6} });
    } else {
        element.classList.add("wrong");

        document.body.classList.add("shake");
        setTimeout(()=>document.body.classList.remove("shake"),300);
    }

    document.getElementById("nextBtn").style.display="block";
}





// Score word
function getScoreWord(score){
    const words={
        1:"Oops!",2:"Try Again",3:"Keep Going",4:"Not Bad",5:"Halfway",
        6:"Good",7:"Well Done",8:"Great",9:"Excellent",10:"Perfect!"
    };
    return words[score] || "";
}



// Show score

function showScore(){
    const exp=document.createElement("div");
    exp.className="explosion";
    document.body.appendChild(exp);
    setTimeout(()=>document.body.removeChild(exp),700);

    const scoreBox=document.getElementById("scoreBox");
    scoreBox.style.display="block";

    document.getElementById("scoreValue").innerText = `${score}/10`;
    document.getElementById("scoreWord").innerText = getScoreWord(score);

    let emoji = score <= 3 ? 
    "😢" :
                score <= 6 ? "😐" :
                score <= 8 ? "😊" : "🎉";

    document.getElementById("reactionEmoji").innerText = emoji;

    history.push({score:score,date:new Date()});
}







// Next button
document.getElementById("nextBtn").addEventListener("click", ()=>{
    current++;
    document.getElementById("nextBtn").style.display="none";

    if(current < questions.length){
        loadQuestion();
    } else {
        document.getElementById("question-box").innerHTML="";
        document.getElementById("choices").innerHTML="";
        showScore();
    }
});





// Again
document.getElementById("againBtn").addEventListener("click", ()=>{
    current=0;
    score=0;
    userAnswers=[];
    document.getElementById("nextBtn").style.display="none";
    document.getElementById("scoreBox").style.display="none";
    loadQuestion();
});




// History
document.getElementById("historyBtn").addEventListener("click", ()=>{

    document.getElementById("nextBtn").style.display="none";

    const hist=document.getElementById("history");
    hist.innerHTML="";
    hist.style.display="block";

    const backBtn=document.createElement("button");
    backBtn.innerText="Back";
    backBtn.className="score-btn";
    backBtn.style.float="right";
    backBtn.onclick=()=>{
        hist.style.display="none";
        document.getElementById("scoreBox").style.display="block";
        document.getElementById("nextBtn").style.display="none";
    };
    hist.appendChild(backBtn);

    history.forEach(h=>{
        const div=document.createElement("div");
        div.style.margin="5px 0";
        div.innerText = `Score: ${h.score}/10 - ${h.date.toLocaleString()}`;
        hist.appendChild(div);
    });

    document.getElementById("scoreBox").style.display="none";
});




// Start quiz
loadQuestion();
