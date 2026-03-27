import React, { useContext } from "react";
import { userContext } from "./Provider2";

const Profile=()=>{
    let data = useContext(userContext);
    return(
        // <Consumer>
        //     {
        //         (x)=>{
        //          return(
        //             <h1>{x}</h1>
        //          )
        //         }
        //     }
        // </Consumer>
        <h1>
            {data}
        </h1>

    )
}
export default Profile