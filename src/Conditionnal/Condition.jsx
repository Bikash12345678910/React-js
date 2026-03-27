// import React,{useState} from 'react'
// const Condition=()=>{
//     const[status,setStatus] = useState(false);
//     const handle = ()=>{
//         setStatus(!status);
//     }
//     return(
//         <>
//             <button onClick={handle}>{status?"ON":"OFF"}</button>
//         </>
//     )

// }
// export default Condition;

//

import React, { useEffect,useState } from "react";
const Condition=()=>{
    const[data,setData]=useState([]);
    useEffect(()=>{
        fetch("https://api.github.com/users")
        .then((x)=>x.json())
        .then((y)=>{setData(y)})
        .catch((err)=>console.log(err))
    },[])
    return(
        <>
        {
            data.length!=0 && data.map((x)=>{
                return(
                    <>
                    <h1>{x.login}</h1>
                    <img src={x.avatar_url} alt=""/>
                    </>
                )
            })
        }
        </>
    )
}
export default Condition;