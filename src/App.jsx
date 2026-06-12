import React, { useReducer, useState } from 'react'

const initialState=[];

  let reducer=(state,action)=>
  {
    switch(action.type)
    {
      case 'add': return [...state,{id:state.length+1,timeToDo:Date.now(),title:action.title,isCompleted:false}];
      case 'remove': return state.map(todo=>todo.id==action.id?{...todo,isCompleted:true}:todo);
      default : return state
    }

  }

export default function App() {

  const [todos,dispatch]= useReducer(reducer,initialState);
  const [title,setTitle]= useState('');

  let AddTitle=()=>
  {
    if (title.length!=0)
    {
      dispatch({type:'add',title});
      setTitle('');

    }
  }
  
  return (
   
    <div>
      <div>
        <input type="text" value={title} onChange={(e)=>setTitle(e.target.value)}/>
        <button onClick={()=>AddTitle()}>Add Task</button>
      </div>
      <ul>
        {
          todos.map(
            (todo)=>
              {
                return (
                <div key={todo.id}>
                    <li key={todo.id} style={{textDecoration:todo.isCompleted? 'line-through':'none'}}>{todo.title}</li>
                    <button onClick={()=>dispatch({type:'remove',id:todo.id})}>Remove</button>
                </div>
                

                )
              }
          )
        }
      </ul>
    </div>
  )
}
