import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'

import TodoItem from '../TodoItem'

import './index.css'

const initialTodosList = [
  {
    id: 1,
    title: 'Book the ticket for today evening',
  },
  {
    id: 2,
    title: 'Rent the movie for tomorrow movie night',
  },
  {
    id: 3,
    title: 'Confirm the slot for the yoga session tomorrow morning',
  },
  {
    id: 4,
    title: 'Drop the parcel at Bloomingdale',
  },
  {
    id: 5,
    title: 'Order fruits on Big Basket',
  },
  {
    id: 6,
    title: 'Fix the production issue',
  },
  {
    id: 7,
    title: 'Confirm my slot for Saturday Night',
  },
  {
    id: 8,
    title: 'Get essentials for Sunday car wash',
  },
]

class SimpleTodos extends Component {
  state = {todosList: initialTodosList, todoInputText: ''}

  onChangeTodoInput = event => {
    this.setState({todoInputText: event.target.value})
  }

  deleteTodoItem = id => {
    const {todosList} = this.state
    const filteredTodosList = todosList.filter(todoItem => todoItem.id !== id)
    this.setState({todosList: filteredTodosList})
  }

  onClickAddTodo = () => {
    const {todoInputText} = this.state
    const trimmedText = todoInputText.trim()

    if (trimmedText === '') {
      return
    }

    const parts = trimmedText.split(' ')
    const lastPart = parts[parts.length - 1]
    const parsedCount = Number(lastPart)

    const isCountValid =
      parts.length > 1 && Number.isInteger(parsedCount) && parsedCount > 0
    const count = isCountValid ? parsedCount : 1
    const title = isCountValid ? parts.slice(0, -1).join(' ') : trimmedText

    const newTodos = Array.from({length: count}, () => ({
      id: uuidv4(),
      title,
    }))

    this.setState(prevState => ({
      todosList: [...prevState.todosList, ...newTodos],
      todoInputText: '',
    }))
  }

  renderTodoInputField = () => {
    const {todoInputText} = this.state

    return (
      <>
        <input
          className="todo-input"
          type="text"
          value={todoInputText}
          onChange={this.onChangeTodoInput}
        />
        <button
          className="add-todo-btn"
          type="button"
          onClick={this.onClickAddTodo}
        >
          Add
        </button>
      </>
    )
  }

  render() {
    const {todosList} = this.state
    return (
      <div className="bg-container">
        <div className="simple-todo-container">
          <h1 className="heading">Simple Todos</h1>
          <div className="todo-input-container">
            {this.renderTodoInputField()}
          </div>
          <ul className="simple-todos-list">
            {todosList.map(todoItemObj => (
              <TodoItem
                todoItemObj={todoItemObj}
                deleteTodoItem={this.deleteTodoItem}
                key={todoItemObj.id}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default SimpleTodos
