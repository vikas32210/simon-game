// let gameSeq=[];
// let userSeq=[];
// let btns=["yellow","red","purple","green"];
// let started = false;
// let level=0;
// let h2=document.querySelector("h2");
// function isMobile(){
//     return /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);
// }

// // 🔹 ADDED: change initial message on mobile
// if(isMobile()){
//     h2.innerText = "Tap anywhere to start the game";
// }
// function startGame(){
//     if(!started){                  // prevent restart
//         console.log("game started");
//         started= true;
//         levelup();
//     }
// }

// // 🔹 MODIFIED: keyboard start
// document.addEventListener("keypress", startGame);

// // 🔹 ADDED: mobile tap start
// document.addEventListener("click", startGame);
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
//     let randidx = Math.floor(Math.random()*4);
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
//    else {
//     let finalScore = level; // 🔹 ADDED

//     h2.innerHTML = `Game over! Your score was <b>${finalScore}</b><br>${isMobile() ? "Tap anywhere to restart" : "Press any key to restart"}`;
//     document.querySelector("body").style.backgroundColor="red";
//     setTimeout(function(){
//         document.querySelector("body").style.backgroundColor="white";
//     },150);
//     reset();
// }

   
// }
 

// function btnpress(){
//     e.stopPropagation();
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

let gameOver = false; // 🔹 ADDED: to prevent instant restart

function isMobile(){
    return /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);
}

if(isMobile()){
    h2.innerText = "Tap anywhere to start the game";
}

function startGame(){
    if(gameOver){                 // 🔹 ADDED: allow restart
        reset();
        started = true;
        levelup();
        return;
    }

    if(!started){
        console.log("game started");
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

function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },1000);
}

function levelup(){
    userSeq=[];
    level++;
    h2.innerText=`Level ${level}`;
    let randidx = Math.floor(Math.random()*4);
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
        let finalScore = level; // 🔹 ADDED: store score
        gameOver = true;       // 🔹 ADDED: block restart

        h2.innerHTML = `Game over! Your score was <b>${finalScore}</b><br>${isMobile() ? "Tap anywhere to restart" : "Press any key to restart"}`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },150);

        setTimeout(() => {
            reset();          // 🔹 MODIFIED: delayed reset
        }, 200);
    }
}

function btnpress(){
    console.log(this);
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
    gameOver = false; // 🔹 ADDED
}

