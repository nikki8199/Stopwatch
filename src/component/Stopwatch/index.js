import { useState,useEffect } from 'react';
import './index.css';

const StopWatch = () => {
    const [Watch ,setWatch] = useState(0);
    const [Running ,setRunning ] = useState(false);

    useEffect(()=>{
        let interval= null;
        if(Running){
            interval = setInterval(() =>{
                setWatch(prevstate => prevstate +10)
            },10)
        }
        else{
            clearInterval(interval)
        }
        return  () =>{
            clearInterval(interval)
        }

    },[Running])

    const onToggleStart = () =>{
        setRunning(true)
    } ;
    const onTogglePause = () =>{
        setRunning(false)
    };

    const onToggleReset = () =>{
        setWatch(0);
        setRunning(false)
    }
     const formatTime = (ms) => {
    const min = Math.floor(ms / 60000).toString().padStart(2, '0');
    const sec = Math.floor((ms / 1000) % 60).toString().padStart(2, '0');
    const msDigit = Math.floor((ms / 10) % 100).toString().padStart(2, '0');
    
    return `${min}:${sec}:${msDigit}`;
    };
    
    return(
        <>
        <div className='timer-2'>
        <h1>STOPWATCH</h1>
        <dv>
            <p>{formatTime(Watch)}</p>
            <div>
                <button onClick={onToggleStart}>START</button>
                <button onClick={onTogglePause}>PAUSE</button>
                <button onClick={onToggleReset}>RESTART</button>
            </div>
        </dv>
        </div>
        </>

    )
}
export default StopWatch
