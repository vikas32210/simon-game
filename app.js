// let gameSeq=[];
// let userSeq=[];
// let btns=["yellow","red","purple","green"];
// let started = false;
// let level=0;
// let h2=document.querySelector("h2");
// document.addEventListener("keypress",function(){
//     console.log("game started");
//     started= true;
//     levelup();
// });
// function btnFlash(btn){
//     btn.classList.add("flash");
//     setTimeout(function(){
//         btn.classList.remove("flash");
//     },1000);
// }
// function userFlash(btn){
//     btn.classList.add("userflash");
//     setTimeout(function(){
//         btn.classList.remove("userflash");
//     },1000);
// }
// function levelup(){
//     userSeq=[];
//     level++;
//     h2.innerText=`Level ${level}`;
//     let randidx = Math.floor(Math.random()*3);
//     let randcolor=btns[randidx];
//     let randbtn=document.querySelector(`.${randcolor}`);
//     gameSeq.push(randcolor);
//     btnFlash(randbtn);
// }
//  function checkAns(idx){
//        if(userSeq[idx]==gameSeq[idx]){
//       if(userSeq.length==gameSeq.length){
//        setTimeout(levelup,1000);
//       }
       
//        }
//     else {
//         h2.innerHTML=`Game over!  Your score was <b>${level}</b><br> press any key to start`;
//         document.querySelector("body").style.backgroundColor="red";
//         setTimeout(function(){
//             document.querySelector("body").style.backgroundColor="white";
//         },150);
//         reset();
//     }
   
// }
 

// function btnpress(){
//     console.log(this);
//     let btn=this;
//     userFlash(btn)
//    let  usercolor=btn.getAttribute("id");
//    userSeq.push(usercolor);
//    checkAns(userSeq.length-1);
   
// }
// let allbtns = document.querySelectorAll(".btn");
// for(btn of allbtns){
//     btn.addEventListener("click",btnpress);
// }
// function reset(){
//     started=false;
//     gameSeq=[];
//     userSeq=[];
//     level=0;

// }
let gameSeq=[];
let userSeq=[];
let btns=["yellow","red","purple","green"];
let started = false;
let level=0;
let h2=document.querySelector("h2");

function isMobile(){
    return /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);
}

if(isMobile()){
    h2.innerText = "Tap anywhere to start";
} else {
    h2.innerText = "Press any key to start";
}

function startGame(){
    if(!started){
        started = true;
        levelup();
    }
}

document.addEventListener("keypress", startGame);
document.addEventListener("click", startGame);

function btnFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },1000);
}

function userFlash(btn){   // 🔹 FIXED: removed stray 'h'
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },1000);
}

function levelup(){
    userSeq=[];
    level++;
    h2.innerText=`Level ${level}`;
    let randidx = Math.floor(Math.random()*4); // 🔹 FIXED: 4 colors
    let randcolor=btns[randidx];
    let randbtn=document.querySelector(`.${randcolor}`);
    gameSeq.push(randcolor);
    btnFlash(randbtn);
}

function checkAns(idx){
    if(userSeq[idx]==gameSeq[idx]){
        if(userSeq.length==gameSeq.length){
            setTimeout(levelup,1000);
        }
    } else {
        let finalScore = level;
        h2.innerHTML = `Game over! Your score was <b>${finalScore}</b><br>${isMobile() ? "Tap anywhere to restart" : "Press any key to restart"}`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },150);
        reset();
    }
}

function btnpress(e){
    e.stopPropagation();  // 🔹 keep startGame from firing
    let btn=this;
    userFlash(btn)
    let usercolor=btn.getAttribute("id");
    userSeq.push(usercolor);
    checkAns(userSeq.length-1);
}

let allbtns = document.querySelectorAll(".btn");
for(btn of allbtns){
    btn.addEventListener("click",btnpress);
}

function reset(){
    started=false;
    gameSeq=[];
    userSeq=[];
    level=0;
}

