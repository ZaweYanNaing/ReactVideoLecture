import React, { useContext } from 'react'
import { myContext } from './App';
export default function Child1() {
    const {age,setAge}=useContext(myContext);
  return (
    <div>Child1 age{age}</div>
  )
}
