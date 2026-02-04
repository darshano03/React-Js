import React, { Component } from 'react'
import UserContext from './userContext'
import { ComponentC } from './ComponentC'


export default class App extends Component {
  render() {
    let username="Darshan"
    return (
      <>
      <UserContext.Provider value={username}>
        <ComponentC/>
      </UserContext.Provider>
      </>
    )
  }
}
