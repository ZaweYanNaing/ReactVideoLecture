import React, { useEffect, useState } from 'react'

export default function Counter() {
    const [count,setcont]=useState(0);
    useEffect(
       ()=>
       {
        console.log("Mounted");
        return ()=>
        {
            console.log("UnMounted");
        }
       },
       []
    )
  return (
    <div>
        <h3>Total Count :{count}</h3>
        <button onClick={()=>setcont(count+1)}>Counter</button>
    </div>
  )
}
