const Topping = (props) => {
  return (
    <div className="topping">
      <h1 className="title">
        {props.name} - {props.price} Kyats
      </h1>
      <img src={props.iloc} alt={props.name} />
      <div className="btngroup">
        <button type="button" className="choosebtn" onClick={props.yes}>
          Yes
        </button>
        <button type="button" className="choosebtn" onClick={props.no}>
          No
        </button>
      </div>
    </div>
  )
}

export default Topping
