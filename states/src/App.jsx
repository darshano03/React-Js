import React, { Component } from "react";
import State_CBC from "./States_CBC";
import './global.css';
import CounterApp from "./CounterApp";
import States_FBC from "./States_FBC";

export default class App extends Component{
    render(){
        return(
            <>
            {/* <State_CBC/>
            <CounterApp/> */}
            <States_FBC/>
            </>
        )
    }
}