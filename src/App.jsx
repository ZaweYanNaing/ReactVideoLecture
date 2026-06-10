import React, { useState } from 'react'
import Counter from './Counter'

const App = () => {
  const [show,setShow]=useState(true);
  return (
    <div>
      {!!show && <Counter/>}
      <button onClick={()=>setShow(show? false:true)}>{show? "Hide":"Show"}</button>
    </div>
  )
}

export default App