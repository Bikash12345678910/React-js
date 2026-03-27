import React from "react";

class CounterApp1 extends React.Component{
    constructor(){
        super();
        this.state={
            counter:0,
        }
    }
    handleIncrement=()=>{
        this.state({counter:this.state.counter+1})
    }
    handleDecrement=()=>{
        this.state({counter:this.state.counter-1})
    }
    handleReset=()=>{
        this.state({counter:0})
    }
    render(){
        return(
            <>
            <h1>{this.state.counter}</h1>
            <button onClick={this.handleIncrement}>Increment</button>
            <button onClick={this.handleDecrement}>Decrement</button>
            <button onClick={this.handleReset}>Reset</button>
        </>
        )
    }
}
export default CounterApp1