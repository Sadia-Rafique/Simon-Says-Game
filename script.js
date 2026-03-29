let gameseq=[];
let userseq=[];
let gamestart=false;
let level=0;
let h3=document.querySelector("h3");
let btns=["red","yellow","purple","green"];
let allbtn=document.querySelectorAll(".btn");
let strbtn=document.querySelector(".startbtn");
//  function for laptop user:
strbtn.addEventListener("click",function(){
if(gamestart==false)
{
    console.log("game start")
    gamestart=true;
    levelUp();
}
})


//  for btn flash:
 function btnflash(btn){
   btn.classList.add("flash");
   setTimeout(function(){
   btn.classList.remove("flash")
   },260);
 }

//   for levels
 function levelUp(){
  userseq=[];
    level++;
    h3.innerText=`Level ${level}`;
    strbtn.innerText=`Game start`;
    let randIndx=Math.floor(Math.random()*4);
    let color=btns[randIndx];
    let randbtn=document.querySelector(`.${color}`);
    gameseq.push(color);
    btnflash(randbtn);
 }
//   for check Ans:
function checkAns(idx){
 if(userseq[idx]===gameseq[idx])
 {
    if(userseq.length===gameseq.length)
    {
     setTimeout(levelUp,1000);
    }
}
 else{
   h3.innerHTML=`Game Over ! Your score is <b>${level}</b> `;
   document.querySelector("body").style.backgroundColor="red";
   setTimeout(function(){
     document.querySelector("body").style.backgroundColor="white";
   },150);
   resetgame();
   strbtn.innerText=`Game Over`;
 }
}
//   for which btn press
 function btnpress(){
  let btn=this;
  btnflash(btn)
  let userclr=btn.getAttribute("id");
  userseq.push(userclr);
  checkAns(userseq.length-1);

}
  for (butn of allbtn)
  {
    butn.addEventListener("click",btnpress);
   
  } 
  //  function  Reset game 
function resetgame(){
  gamestart=false;
  gameseq=[];
  userseq=[];
  level=0;
  strbtn
}
