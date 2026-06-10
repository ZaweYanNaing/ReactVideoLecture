import React, { createContext, useState } from 'react'
import Counter from './Counter'
import Child1 from './Child1';
import Child2 from './Child2';

export const myContext=createContext();
const App = () => {
 
  const [name,setName]=useState("Zawe");
  const [age,setAge]=useState(24);
  return (
    <div>
      <myContext.Provider value={{name,setName,age,setAge}}>
        <h2>parent: Age : {age}</h2>
        <Child1/>
        <Child2/>
      </myContext.Provider>
     
    </div>
  )
}

export default App