import React, { Component } from 'react'

export default class Task1 extends Component {
  render() {
    let data={
        amount:prompt("Enter the amount"),
        time:prompt("Enter the Duration in years "),
        rate:prompt("Enter the rate of intrest")
    }
    
    return (
      <>
        <h1> Amount is {data.amount}</h1>
        <h1>Duration is {data.time} year</h1>
        <h1>Rate is {data.rate}%</h1>
        <h1>principle amount {(data.amount*data.time*data.rate*0.01)+1*data.amount}/-</h1>

      </>
    )
  }
}
