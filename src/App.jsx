import { useState } from 'react'
import './App.css'
import { toppings } from './assets/data'
import Topping from './Topping'
import Voucher from './voucher'

const App = () => {
  const [start, setStart] = useState(true)
  const [total, setTotal] = useState(4000)
  const [index, setIndex] = useState(0)
  const [topping, setTopping] = useState(toppings[0])
  const [loc, setLoc] = useState('/topping/' + toppings[0].imgname)
  const [chooseList, setChooseList] = useState([])

  const next = () => {
    setStart(false)
  }

  const yes = () => {
    incIndex(true)
  }

  const no = () => {
    incIndex(false)
  }

  const incIndex = (selected) => {
    if (selected) {
      setChooseList((prev) => [...prev, topping])
      setTotal((prev) => prev + topping.price)
    }

    const nextIndex = index + 1
    setIndex(nextIndex)

    if (nextIndex < toppings.length) {
      setTopping(toppings[nextIndex])
      setLoc('/topping/' + toppings[nextIndex].imgname)
    }
  }

  const voucherList = [{ name: 'Ice Cream', price: 4000 }, ...chooseList]

  return (
    <div className="container">
      {start ? (
        <div className="start-screen">
          <img src="/topping/ice cream.jpg" alt="icecream" />
          <h3>Start Choosing Toppings</h3>
          <h1>Price : {total} Kyats</h1>
          <div className="btncontainer">
            <button type="button" className="btn" onClick={next}>
              Continue
            </button>
          </div>
        </div>
      ) : index < toppings.length ? (
        <Topping
          name={topping.name}
          price={topping.price}
          iloc={loc}
          yes={yes}
          no={no}
        />
      ) : (
        <Voucher list={voucherList} total={total} />
      )}
    </div>
  )
}

export default App
