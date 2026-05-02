// Write your code here
import {Component} from 'react'
import './index.css'
import DenominationItem from '../DenominationItem/index'

class CashWithdrawal extends Component {
  state = {balance: 2000}

  updateBalance = denom => {
    this.setState(prev => ({balance: prev.balance - denom}))
  }

  render() {
    const {balance} = this.state
    const {denominationsList} = this.props
    return (
      <div className="bg">
        <div className="container">
          <div className="name-section">
            <p className="initial">s</p>
            <p className="name">Sarah Williams</p>
          </div>
          <div className="balance-section">
            <p className="balance-text">Your Balance</p>
            <div>
              <p className="amount">{balance}</p>
              <p className="rupees-text">In Rupees</p>
            </div>
          </div>
          <p className="amount">Withdraw</p>
          <p className="sum-text">CHOOSE SUM (IN RUPEES)</p>
          <ul className="denomination-container">
            {denominationsList.map(eachDenom => (
              <DenominationItem
                denomination={eachDenom}
                key={eachDenom.id}
                updateBalance={this.updateBalance}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}
export default CashWithdrawal
