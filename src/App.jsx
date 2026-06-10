import React, { useCallback, useState } from 'react'
import Child from './Child';

export default function App() {
  const [title,setTitle]=useState("Hello");
  const [num,setNum]=useState(3);
  console.log("Parent ...");

  let calculate=useCallback(()=>
  {
    console.log("Calculate ...")
    return num;
  },[])
  return (
    <div>
      <Child title={title} setTitle={setTitle} calculate={calculate}/>
      <button onClick={()=>setNum(num+1)}>Change Num</button>
      <input type="text" onChange={(e)=>setTitle(e.target.value)}/>
      {calculate()}
    </div>
  )
}
