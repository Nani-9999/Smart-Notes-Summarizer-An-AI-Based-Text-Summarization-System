const inputText = document.getElementById("inputText");
const summaryText = document.getElementById("summaryText");
const keywordContainer = document.getElementById("keywordContainer");
const historyList = document.getElementById("historyList");
const thinking = document.getElementById("thinkingGlow");

function summarizeText(){

thinking.style.display="block";

setTimeout(()=>{

thinking.style.display="none";

const text = inputText.value.trim();

if(!text) return;

const sentences = text.match(/[^.!?]+[.!?]+/g) || [];

const summary = sentences.slice(0,3).join(" ");

summaryText.value = summary;

extractKeywords(text);
saveHistory(summary);

},1200);

}

/* KEYWORDS */
function extractKeywords(text){

const words = text.toLowerCase().split(/\s+/);
const freq={};

words.forEach(w=>{
if(w.length>3){
freq[w]=(freq[w]||0)+1;
}
});

keywordContainer.innerHTML="";

Object.entries(freq)
.sort((a,b)=>b[1]-a[1])
.slice(0,8)
.forEach(([w])=>{
const span=document.createElement("span");
span.innerText=w;
keywordContainer.appendChild(span);
});
}

/* HISTORY */
function saveHistory(s){
let h=JSON.parse(localStorage.getItem("h")||"[]");
h.unshift(s);
h=h.slice(0,5);
localStorage.setItem("h",JSON.stringify(h));
loadHistory();
}

function loadHistory(){
let h=JSON.parse(localStorage.getItem("h")||"[]");
historyList.innerHTML=h.map(x=>`<li>${x}</li>`).join("");
}
loadHistory();

/* COPY */
function copySummary(){
navigator.clipboard.writeText(summaryText.value);
}

/* DOWNLOAD */
function downloadSummary(){
const blob=new Blob([summaryText.value]);
const a=document.createElement("a");
a.href=URL.createObjectURL(blob);
a.download="summary.txt";
a.click();
}

/* SPEAK */
function speakSummary(){
const s=new SpeechSynthesisUtterance(summaryText.value);
speechSynthesis.speak(s);
}

/* PARTICLES */
particlesJS("particles-js",{
particles:{
number:{value:80},
color:{value:["#00e5ff","#8b5cf6"]},
shape:{type:"circle"},
opacity:{value:0.5},
size:{value:3},
move:{enable:true,speed:2},
line_linked:{enable:true,color:"#00e5ff"}
}
});