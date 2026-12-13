import './index.css'

const TodoItem = props => {
  const {todoItemObj, deleteTodoItem} = props
  const {title, id} = todoItemObj
  const onDelete = () => {
    deleteTodoItem(id)
  }

  return (
    <li className="todo-item-container">
      <p className="todo-item">{title}</p>
      <button type="button" className="delete-btn" onClick={onDelete}>
        Delete
      </button>
    </li>
  )
}

export default TodoItem
