import React from 'react'

const  Child=React.memo(({title,setTitle,calculate})=> {
    console.log("Child ....");
  return (
    <div>{title} {calculate()}</div>

  )
})

export default Child
