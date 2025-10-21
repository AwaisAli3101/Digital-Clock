import Clock  from "./Clock";
import "./App.css";
import { useState } from "react";
function App()
{
  const [color,setColor]=useState("black");
  return <>

  <div className="App">

  <h1>Digital Clock in React JS</h1>

  <select onChange={(e)=>setColor(e.target.value)} className="dropdown">
    <option value="white">White</option>
    <option value="red">Red</option>
    <option value="blue">Blue</option>
    <option value="green">Green</option>

  </select>


  <Clock color={color}/>

  </div>

  </>
}

export default App;
