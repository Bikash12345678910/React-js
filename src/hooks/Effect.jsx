import React,{useState,useEffect} from "react";
const Effect=()=>{
    let [count,setCount]=useState(0);

    useEffect(()=>{
        console.log(count);
    },[count])
    return(
        <>
            <h1>{count}</h1>
            <button onClick={
                ()=>{
                    setCount(count+1)
                }
            }>Click</button>
        </>
    )
}
export default Effect;