import React, { createContext, useMemo, useRef, useState } from 'react'
import Counter from './Counter'
import Child1 from './Child1';
import Child2 from './Child2';

export const myContext=createContext();
const App = () => {


  const [name,setName]=useState("Zawe");
  const [n,setN]=useState(24);

  let nameRef=useRef();

  let calculate=useMemo(()=>
  {
    console.log("Hi");
    let total=0;
    for (let i=1;i<1000000;i++)
    {
      total+=i;
    }
    return total;

  },[n]);
 
  
  return (
    <div>
      <h5>Name: {name}</h5>
      <h6>Total: {calculate}</h6>
      
      <div>
        <input type="text" ref={nameRef}/>
        <button onClick={()=>setName(nameRef.current.value)}>Change Name</button>
        <button onClick={()=>setN(n+1)}>Change Value</button>

      </div>
   
     
    </div>
  )
}

export default App