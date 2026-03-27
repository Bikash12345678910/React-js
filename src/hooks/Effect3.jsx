import React,{useState, useEffect} from "react";

const Effect3 =()=>{
    const [data,setData] = useState([])
    useEffect(()=>{
        async function A(){
            try{
                let data=await fetch("https://api.github.com/users");
                let finalData=await data.json();
                setData(finalData);
            }
            catch(error){
                console.log(error);
                
            }
        }
        A()
    })
    return (
        <div>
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
        </div>
    )
}
export default Effect3;