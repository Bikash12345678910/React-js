import React,{useState,useEffect} from 'react';
const Effect1 = ()=>{
    const [data,setData] = useState([]);
    useEffect(()=>{
        fetch("https://api.github.com/users")
        .then((x)=>{return x.json()})
        .then((y)=>{setData(y)})
        .catch((err)=>{
            console.log(err);
            
        })
    },[])

    return(
        <>
            {
                data.map((x)=>{
                    return(
                        <>
                            <h1>{x.id}</h1>
                            <h1>{x.login}</h1>
                            <img src={x.avatar_url} alt="" />
                        </>
                    )
                })
            }
        </>
    )
}
export default Effect1;