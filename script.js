let boxes=document.querySelectorAll(".box");
let resetBtn=document.querySelector("#reset");
let newGameBtn=document.querySelector("#newgame");
let msgContainer=document.querySelector(".msg-container");
let msg=document.querySelector(".msg");
let turn0=true;
let winPatterns=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const resetGame=()=>{
    turn0=true;
    enableBoxes();
    msgContainer.classList.add("hide");
}
const enableBoxes=()=>{
    for(let box of boxes){
        box.disabled=false;
     box.innerText="";
    }
}
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
       if(turn0){
        box.innerText="O";
        box.style.color="#b0413e"
        console.log("turn0");
        turn0=false;
       }
       else{
        box.innerText="X";
        box.style.color="#004E89"
        turn0=true;
        console.log("turnX");
       }
       box.disabled=true;
       checkWinner();
    });
});
const disableBoxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}
const showWinner = (winner) => {
    msg.innerText=`Congratulations,Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
};
const checkWinner=()=>{
    for(let pattern of winPatterns){
   let position1=boxes[pattern[0]].innerText;
    let position2=boxes[pattern[1]].innerText;
     let position3=boxes[pattern[2]].innerText;
     if(position1 !="" && position2 != "" && position3 != ""){
        if(position1==position2 && position2==position3){
        console.log("Winner!",position1);
        showWinner(position1);
     }
     }
    }

};
newGameBtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);