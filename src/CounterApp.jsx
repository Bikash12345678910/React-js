import React, { useState } from "react";

const CounterApp = ()=>{
    let [counter, setCounter] = useState(0);
    let handleIncrement=()=>{

    }
    let handleDecrement=()=>{

    }
    let handleReset=()=>{

    }


    return(
        <>
            <h1>{counter}</h1>
            <button onClick={handleIncrement}>Increment</button>
            <button onClick={handleDecrement}>Decrement</button>
            <button onClick={handleReset}>Reset</button>
        </>
    )
}
export default CounterApp;