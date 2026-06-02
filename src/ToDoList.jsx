import React, { useState } from 'react'

export const ToDoList = () => {
    const [toDo,setToDo]=useState([]);
    const [task,setTask]=useState("");

  return (
    <>
    <input type="text" value={task} onChange={(e)=>setTask(e.target.value)}/>
    <button onClick={()=>{setToDo([...toDo,task]); setTask("");}}>Add New Task</button>


    <ul>
      {
        toDo.map((item,index)=>(
            
                <li key={index}>
                    {item}
                    <button onClick={()=>setToDo(toDo.filter((value,i)=>i!=index))}>Remove</button>
                </li>
                
            
        ))
      }
    </ul>
    </>
  )
}
