import React, { useState } from 'react'

const Calculator = () => {

    //react hooks/helper functions
    //usestate, useref, useeffect

    const [input, setInput] = useState("") //state for input


    const handleClick = (value) => {
        setInput(input + value)  // "4" + "1" = "41"
    }

    const handleClear = ()=>{
        setInput("")
    }

    const calculate = () => {
        try{
            setInput(eval(input).toString())
        }
        catch{
            setInput("Error")
        }
    }

    const backspace = () =>{
        setInput(input.slice(0,-1))
    }

  return (
    <div style={{textAlign: "center", justifyContent: "center"}}>
        <h2>React Calculator </h2>
        <div className='calc-container'>
            <div className='input'>{input || 0}</div>
            <div style={{margin: "5px"}}>
                <button onClick={()=>handleClick("1")}>1</button>
                <button onClick={()=>handleClick("2")}>2</button>
                <button onClick={()=>handleClick("3")}>3</button>
                <button onClick={()=>handleClick("+")}>+</button>
            </div>
            <div style={{margin: "5px"}}>
                <button onClick={()=>handleClick("4")}>4</button>
                <button onClick={()=>handleClick("5")}>5</button>
                <button onClick={()=>handleClick("6")}>6</button>
                <button onClick={()=>handleClick("-")}>-</button>
            </div>
            <div style={{margin: "5px"}}>
                <button onClick={()=>handleClick("7")}>7</button>
                <button onClick={()=>handleClick("8")}>8</button>
                <button onClick={()=>handleClick("9")}>9</button>
                <button onClick={()=>handleClick("*")}>*</button>
            </div>
            <div style={{margin: "5px"}}>
                <button onClick={()=>handleClear()}>C</button>
                <button onClick={backspace}>backspace</button>
                <button onClick={()=>handleClick("0")}>0</button>
                <button onClick={()=>handleClick("/")}>/</button>
                <button onClick={calculate}>=</button>
            </div>
        </div>
    </div>
  )
}

export default Calculator