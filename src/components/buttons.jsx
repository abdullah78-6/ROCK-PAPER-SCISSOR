import { useEffect, useRef, useState } from "react";
import styles from "./buttons.module.css";

function But({handlechoice,cr,pr,f,playerchoice,computerchoice}){
    let [isshaking,setshaking]=useState(false);
    let[playerimg,setplayerimg]=useState(null);
    let[computerimg,setcomputerimg]=useState(null);
    const imgmap={
        ROCK:"/images.png",
        PAPER:"/images (2).png",
        SCISSOR:"/images (1).png"
    }
    function handle(choice){
        setshaking(true);
        setplayerimg(null);
        setcomputerimg(null);
        setTimeout(()=>{
           


           const compchoice=handlechoice(choice);
           setplayerimg(imgmap[choice]);
            setcomputerimg(imgmap[compchoice]);
            setshaking(false);
           


        },2000);
    }
    
   
return <div>
    <div className={styles.gameArea}>
        {isshaking?(
            <>
            
              <img className={`${styles.hand} ${styles.shake}`} src="/images.png " />
             <img className={`${styles.hand}${styles.computerHand}`} src="/images.png" />
            </>
        ):(
            <>
            <img className={styles.hand} src={playerimg||"/images.png" } alt="player hand"/>
            <img className={`${styles.hand} ${styles.computerHand}`} src={computerimg || "/images.png"} alt="computer hand" />
            </>
        )}

    </div>
    
  
    
    <div className={styles.scores}>
    <h1>PLAYER SCORE:{pr}</h1>
    <h1>COMPUTER SCORE:{cr}</h1>
    <h1>FINAL RESULT IS:{f}</h1>
    </div>
        <div className={styles.buttons}>
        <button onClick={(e)=>handle("ROCK")} >
            <img src="./images.png"/>ROCK
        </button>
        <button onClick={(e)=>handle("PAPER")}>
            <img src="./images (2).png"/>PAPER
        </button>
        <button onClick={(e)=>handle("SCISSOR")}>
            <img src="./images (1).png"/> SCISSOR
            </button>
        
        </div>
    </div>

}
export default But;