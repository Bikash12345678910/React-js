import React,{useState} from "react";

const Switch=()=>{
    const[color,setColor] = useState("blue");
    switch(color){
        case "red":
            return <h1 style={{color:color}}>Red</h1>
        case "blue":
            return <h1 style={{color:color}}>Blue</h1>
        case "green":
            return <h1 style={{color:color}}>Green</h1>
        default:
            return <h1>Nothing Selected</h1>
    }
}
export default Switch;
