import React, { useContext } from 'react'
import { myContext } from './App'

export default function Child2() {
  const {age,setAge}=useContext(myContext)
  return (
    <div>Child2 : <button onClick={()=>setAge(age+1)}>Increase Age</button></div>
  )
}
