import React from 'react'
import Calculator from './components/Calculator'
import "./App.css"
import Header from './components/Header'
import Footer from './components/Footer'
import Counter from './components/Counter'

const App = () => {
  return (
    <div style={{height: "100vh"}}>
      <Header/>
      <Calculator/>
      <Counter/>
      <Footer/>
    </div>
  )
}

export default App