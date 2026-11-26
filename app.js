let gameSeq = [];
let userSeq = [];

let btnn = document.querySelectorAll(".btn");

let started = false;
let level = 0;

let h2 = document.querySelector('h2');

document.addEventListener('keypress' , function(){
  if(started==false){
    started = true;
    console.log("Game started")
    levelUp();
  }
});

let btns = ["red","green","orange","lightblue"]

function btnFlash(btn){
   btn.classList.add("flash");
   setTimeout(function (){
    btn.classList.remove("flash");
   },300);
}

function levelUp(){
  level++;
  h2.innerText = `Level ${level}`;
 
  let ri = Math.floor((Math.random()*4)-0.1);
  let rndColor = btns[ri];
  gameSeq.push(rndColor);
  let rndbtn = document.querySelector(`.${rndColor}`);
  console.log(rndColor);
  btnFlash(rndbtn);
}

let i = 0;
 
  for(btn of btnn){
btn.addEventListener('click' , function(){
     
         if(this.innerText!=gameSeq[i]){
           h2.innerText = `You choose wrong color ,  your score  = ${level}\n Press any key to restart the game`;
           gameSeq = [];
           i=0;
           started = false;
           level = 0;
         }else{
          i++;
          btnFlash(this);
         }
     
})
}

for(btn of btnn){
  setTimeout(btn.addEventListener('click' , function(){
    if(i==level && started){
        levelUp();
        i=0;
    }
  }),1000)
}