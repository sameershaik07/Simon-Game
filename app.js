gameSeq= []; //stores random colors
userSeq=[];  //stores user colors
colors = ["red","green","blue","yellow"];
let start =false;
let level=0;
let h2 = document.querySelector("h2");
let scoreCard =document.querySelector(".hidden");
let allbtns = document.querySelectorAll(".btn");

for(btns of allbtns){
    btns.addEventListener("click",btnpress);
}

//starts the game
document.addEventListener("keypress",function(){
    if(!start){
       
        start =true;
        
        levelUp();

    }
})

//function to give flash effect when button is clicked
function btnFlash(btn){
    btn.classList.add("flash");
    setTimeout(() => {
        btn.classList.remove("flash")
    }, 200);
}

function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(() => {
        btn.classList.remove("userflash")
    }, 200);
}

//checks is user clicks correct sequence
function checkUser(ind){
    if(userSeq[ind]==gameSeq[ind] ){
        
       if(userSeq.length==gameSeq.length){
            
           setTimeout(levelUp, (1000));
       }
    }
    else{
        redbg();
        h2.innerText="Game Over! Press any key to start.";
        scoreCard.innerText= `Your score is ${level-1}`;

        level=0;
        gameSeq=[];
        start=false;
    }
    
}

//function stores user color and sent it to check function
function btnpress(){
    let btn = this;
    userFlash(btn);
    let color = btn.getAttribute("id");
    userSeq.push(color);
    console.log(gameSeq);
    console.log(userSeq);
   let ind =userSeq.length-1;
   checkUser(ind);
}

//function that performs game at every level
function levelUp(){
    scoreCard.innerText="";
    userSeq=[];
    level++;
    h2.innerText= `Level ${level}`;
    let randInd = Math.floor(Math.random()*4);
    let color = colors[randInd];
    let btn = document.querySelector(`.${color}`);
    gameSeq.push(color);
    btnFlash(btn);


}

function redbg(){
    let body = document.querySelector("body");
    body.classList.add("bgRed");
    setTimeout(()=> {
        body.classList.remove("bgRed");
    }, 300);
}