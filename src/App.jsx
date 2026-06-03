
import React, { useRef, useState } from 'react'
import './App.css'
import Item from './Item';



function App() {
  const [items,setItems]=useState([]);
  const refName=useRef(null);
  const refUnit=useRef(null);
  const refPrice=useRef(null);
  
  let setItem=()=>
  {
    let id=items.length+1;
    let name=refName.current.value;
    let unit=refUnit.current.value;
    let price=refUnit.current.value;
    setItems([...items,{id,name,unit,price}]);
  }

  return (
    <>
    <div className='con'>
        <div class="label">
          <label for="Name">Item Name</label>
          <input type="text" id='Name' ref={refName}/>
        </div>

         <div class="label">
          <label for="Unit">Unit</label>
          <input type="number" id='Unit' ref={refUnit}/>
        </div>

         <div class="label">
          <label for="Price">Price</label>
          <input type="number" id='Price' ref={refPrice}/>
        </div>

        <button onClick={setItem}>Insert</button>
    </div>
    <div>
      <h2>You Have {items.length} items</h2>
    </div>

    <div>
      {
        items.map(
          (value,index)=>
          (
            <Item id={value.id} name={value.name} unit={value.unit} price={value.price} key={value.id}/>
          )
        )
      }
    </div>
    
  
    
    </>
  )
}

export default App
