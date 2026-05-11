import React from 'react';
import {useState} from 'react';

function Counter(){
    const[Count,setCount]=useState(0);
    return (
        <div>
        <h2>Counter</h2>
        <p>You have clicked me {Count} Times </p>
        <button onClick={()=>{setCount(Count+1)}}> + </button>
        <button onClick={()=>{setCount(Count-1)}}> - </button>
        </div>
    )
}
export default Counter 
