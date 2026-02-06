import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  
  const [ result, setResult] = useState(0);

  let num1 = 0;
  let num2 = 0;

  const onChangeNum1 = (event)=>{
    num1 = parseFloat(event.target.value);
  }

  const onChangeNum2 = (event)=>{
    num2 = parseFloat(event.target.value);
  }

  const sum = ()=>{
    let add = num1 + num2;
    setResult(add)
  }

  return (
    <>
        <h1>Calculator</h1>
        <label>Num 1</label>
        <input type={'number'} onChange={onChangeNum1}  />
        <label>Num 2</label>
        <input type={'number'}  onChange={onChangeNum2} />

        <button onClick={()=>sum()}>+</button>
        <button>-</button>
        <button>*</button>
        <button>/</button>

        <p> The result is {result}</p>
    </>
  )
}

export default App
