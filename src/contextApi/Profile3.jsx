import React, { useContext } from "react";
import { context } from "./Provider3";

const Profile3 = () => {
    let data = useContext(context);
    return (
        // <Consume>
        //     {
        //         (x)=>{
        //             return(
        //                 x.map((item)=>{
        //                     return(
        //                         <>
        //                             <h1>{item.id}</h1>
        //                             <img src={item.avatar_url} alt="" />
        //                         </>
        //                     )
        //                 })
        //             )
        //         }
        //     }
        // </Consume>
        <>
            {
                data.map((x) => {
                    return (
                        <>
                            <h1>{x.id}</h1>
                        </>
                    )
                })
            }
        </>
    )
}
export default Profile3;