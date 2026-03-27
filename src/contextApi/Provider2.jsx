import React, { createContext } from "react";
export const userContext = createContext("");
let {Provider} = userContext;

const Provider2=(props)=>{
    console.log(userContext);
    return(
        <Provider value={12345}>
            {props.children}
        </Provider>
    )
}
export default Provider2;