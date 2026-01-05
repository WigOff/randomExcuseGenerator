import "./App.css";
import Axios from "axios";
import { useState } from "react";





function App() {
  const [excuse, setExcuse] = useState("");

  function generate(type){
    Axios.get(`https://excuser-three.vercel.app/v1/excuse/${type}`).then((res)=>{
    return setExcuse(res.data[0].excuse);
    })
  }


  return (
  <div className="App">
    <h1>Generate Excuse!</h1>
    <button value="Party" onClick={() => generate("party")}>Party</button>
    <button value="Office"onClick={() => generate("office")}>Office</button> 
    <button value="Family"onClick={() => generate("family")}>Family</button>
    <p>{excuse}</p>
  </div>);
}

export default App;
