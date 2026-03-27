import React,{useState} from "react";

const Ifandelse=()=>{
    const[data,setData]=useState("Loading...");
    const handle = ()=>{
        const a = 10;
        const b = 20;
        if(a>b){
            setData("a is greater than b");
        }

        else{
            setData("b is greater than a");
        }
    }

    return(
        <>
        <h1>{data}</h1>
        <button onClick={handle}>Check</button>
        </>
    )
}
export default Ifandelse;