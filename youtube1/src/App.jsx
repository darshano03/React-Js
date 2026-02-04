import React, { Component } from 'react'

import './global.css';
import Navbar from './Navbar1';
import { Container } from './container';
import Footer from './Footer';


export default class App extends Component {
  render() {
    return (
      <>
      <Navbar/>
      <Container/>
      <Footer/>
      </>
    )
  }
}
