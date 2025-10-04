import But from "./buttons.jsx";
import { useState } from "react";

   
function Fun(){
      let [pscore,setpscore]=useState(0);
    let [cscore,setcscore]=useState(0);
    let [final,setfinal]=useState("");
    function handlechoice(playerchoice){
        let comp=["ROCK","PAPER","SCISSOR"];
        let cres=Math.floor(Math.random()*comp.length);
        let cd=comp[cres];
        if(playerchoice===cd){
            setfinal("GAME IS DRAW");
        }
        else if((playerchoice==="ROCK"&&cd==="SCISSOR")||(playerchoice==="SCISSOR"&&cd==="PAPER")||(playerchoice==="PAPER"&&cd==="ROCK")){
            setfinal(`PLAYER WINS BECAUSE COMPUTER CHOOSE ${cd}`);
            setpscore((prev)=>prev+1);
        }
        else{
            setfinal(`COMPUTER WINS BECAUSE HE CHOOSE ${cd}`);
            setcscore((prev)=>prev+1);
        }
        return cd;

    }
    
    
   return <>
    <But handlechoice={handlechoice} cr={cscore} pr={pscore} f={final}></But>

   </>
}
export default Fun;