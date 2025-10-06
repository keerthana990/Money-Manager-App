import './index.css'

const MoneyDetails = props => {
  const {balance, income, expenses} = props
  return (
    <div className="moneyDetails-container">
      <div className="moneyDetail-balance">
        <div>
          <img
            src="https://assets.ccbp.in/frontend/react-js/money-manager/balance-image.png"
            alt="balance"
          />
        </div>
        <div className="moneyDetails">
          <p>Your Balance</p>
          <p data-testid="balanceAmount" className="money">
            Rs {balance}
          </p>
        </div>
      </div>
      <div className="moneyDetail-income">
        <div>
          <img
            src="https://assets.ccbp.in/frontend/react-js/money-manager/income-image.png"
            alt="income"
          />
        </div>
        <div className="moneyDetails">
          <p>Your Income</p>
          <p data-testid="incomeAmount" className="money">
            Rs {income}
          </p>
        </div>
      </div>
      <div className="moneyDetail-expenses">
        <div>
          <img
            src="https://assets.ccbp.in/frontend/react-js/money-manager/expenses-image.png"
            alt="expenses"
          />
        </div>
        <div className="moneyDetails">
          <p>Your Expenses</p>
          <p data-testid="expensesAmount" className="money">
            Rs {expenses}
          </p>
        </div>
      </div>
    </div>
  )
}
export default MoneyDetails
