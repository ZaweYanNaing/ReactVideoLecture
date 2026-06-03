import React from 'react'

function Item({id,name,unit,price}) {
  return (
    <div>
        <p>id{id}</p>
        <p>Item Name {name}</p>
        <p>Unit {unit}</p>
        <p>Price : {price}</p>
    </div>
  )
}

export default Item