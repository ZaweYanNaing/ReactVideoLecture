const Voucher = ({ list, total }) => {
  return (
    <div className="voucher">
      <h1 className="voucher-title">Your Voucher</h1>
      {list.map((item, index) => (
        <div className="item" key={index}>
          <p>{item.name}</p>
          <p>{item.price}</p>
        </div>
      ))}
      <h1 className="voucher-total">Total : {total} Kyats</h1>
    </div>
  )
}

export default Voucher
