import React, { createRef } from 'react';
class Uncontrolled extends React.Component{
    constructor(){
        super();
        this.username = createRef();
        this.password = createRef();
    }

    handleChange=(e)=>{
        e.preventDefault();
        let user = this.username.current.value;
        let pass = this.password.current.value;
        console.log(user, pass);
    }

    render(){
        
        return(
            <form action="">
                <fieldset>
                    <label htmlFor="">Username: </label>
                    <input ref={this.username} type="text" name="" id="" /> <br/><br/>

                    <label htmlFor="">Password: </label>
                    <input ref={this.password} type="text" name="" id="" /><br /><br />

                    <button type='submit' onClick={this.handleChange}>Click</button>
                </fieldset>
            </form>
        )
    }
}
export default Uncontrolled