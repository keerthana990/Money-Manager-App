import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import MoneyDetails from '../MoneyDetails'
import TransactionItem from '../TransactionItem'
import './index.css'

const transactionTypeOptions = [
  {
    optionId: 'INCOME',
    displayText: 'Income',
  },
  {
    optionId: 'EXPENSES',
    displayText: 'Expenses',
  },
]

class MoneyManager extends Component {
  state = {
    balance: 0,
    income: 0,
    expenses: 0,
    title: '',
    amount: '',
    type: transactionTypeOptions[0].optionId,
    transactionsList: [],
  }

  onChangeTitle = event => {
    this.setState({title: event.target.value})
  }

  onChangeAmount = event => {
    this.setState({amount: event.target.value})
  }

  onChangeType = event => {
    this.setState({type: event.target.value})
  }

  onAddTransaction = event => {
    event.preventDefault()
    const {title, amount, type} = this.state

    if (title === '' || amount === '') {
      alert('Please enter both title and amount')
      return
    }

    const newTransaction = {
      id: uuidv4(),
      title,
      amount: parseInt(amount),
      type,
    }

    let incomeValue = 0
    let expensesValue = 0

    if (type === 'INCOME') {
      incomeValue = newTransaction.amount
    } else {
      expensesValue = newTransaction.amount
    }

    this.setState(prevState => ({
      transactionsList: [...prevState.transactionsList, newTransaction],
      income: prevState.income + incomeValue,
      expenses: prevState.expenses + expensesValue,
      balance: prevState.balance + incomeValue - expensesValue,
      title: '',
      amount: '',
      type: transactionTypeOptions[0].optionId,
    }))
  }

  onDeleteTransaction = id => {
    const {transactionsList, income, expenses, balance} = this.state

    const transactionToDelete = transactionsList.find(each => each.id === id)

    let updatedIncome = income
    let updatedExpenses = expenses
    let updatedBalance = balance

    if (transactionToDelete.type === 'INCOME') {
      updatedIncome -= transactionToDelete.amount
      updatedBalance -= transactionToDelete.amount
    } else {
      updatedExpenses -= transactionToDelete.amount
      updatedBalance += transactionToDelete.amount
    }

    const updatedList = transactionsList.filter(each => each.id !== id)

    this.setState({
      transactionsList: updatedList,
      income: updatedIncome,
      expenses: updatedExpenses,
      balance: updatedBalance,
    })
  }

  render() {
    const {
      balance,
      income,
      expenses,
      transactionsList,
      title,
      amount,
      type,
    } = this.state

    return (
      <div className="container">
        <div className="profile-section">
          <h1>Hi, Keerthana</h1>
          <p>
            Welcome back to your <span>Money Manager</span>
          </p>
        </div>

        <div className="moneyDetails">
          <MoneyDetails balance={balance} income={income} expenses={expenses} />
        </div>

        <div className="transactionItem">
          <div className="transactionItem-left">
            <form onSubmit={this.onAddTransaction}>
              <h2>Add Transaction</h2>

              <label htmlFor="title">TITLE</label>
              <br />
              <input
                type="text"
                id="title"
                placeholder="TITLE"
                className="input"
                value={title}
                onChange={this.onChangeTitle}
              />
              <br />

              <label htmlFor="amount">AMOUNT</label>
              <br />
              <input
                type="text"
                id="amount"
                placeholder="AMOUNT"
                className="input"
                value={amount}
                onChange={this.onChangeAmount}
              />
              <br />

              <label htmlFor="type">TYPE</label>
              <br />
              <select
                id="type"
                className="input"
                value={type}
                onChange={this.onChangeType}
              >
                {transactionTypeOptions.map(each => (
                  <option key={each.optionId} value={each.optionId}>
                    {each.displayText}
                  </option>
                ))}
              </select>
              <br />
              <button type="submit" className="add-button">
                Add
              </button>
            </form>
          </div>

          <div className="transactionItem-right">
            <ul className="transactions-list">
              <li>
                <h1>History</h1>
              </li>
              <li className="transactions-header">
                <p className="header-text">Title</p>
                <p className="header-text">Amount</p>
                <p className="header-text">Type</p>
              </li>
              {transactionsList.map(each => (
                <TransactionItem
                  key={each.id}
                  transactionDetails={each}
                  onDeleteTransaction={this.onDeleteTransaction}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    )
  }
}

export default MoneyManager
