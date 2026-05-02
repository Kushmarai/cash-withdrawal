// Write your code here
import './index.css'

const DenominationItem = props => {
  const {denomination, updateBalance} = props
  const {value} = denomination

  const withdrawMoney = () => {
    updateBalance(value)
  }
  return (
    <li className="list-item">
      <button type="button" className="button" onClick={withdrawMoney}>
        {value}
      </button>
    </li>
  )
}

export default DenominationItem
