import {useState} from 'react'
import './index.css'

const TodoItem = props => {
  const {todoItemObj, deleteTodoItem} = props
  const {title, id} = todoItemObj

  const [editTodoInput, setEditTodoInput] = useState(title)
  const [updatedTitle, setUpdatedTitle] = useState(title)
  const [isEditable, setIsEditable] = useState(false)
  const [isChecked, setIsChecked] = useState(false)

  const onClickEdit = () => {
    setIsEditable(prev => !prev)
    const trimmedEditText = editTodoInput.trim()
    if (trimmedEditText.length > 0) {
      setUpdatedTitle(editTodoInput)
    } else {
      setUpdatedTitle(title)
    }
  }

  const onToggleCheckbox = () => {
    setIsChecked(prev => !prev)
  }

  const titleClassName = isChecked ? 'todo-item checked-todo' : 'todo-item'

  return (
    <li className="todo-item-container">
      <div className="todo-text-container">
        {isEditable ? (
          <input
            type="text"
            className="edit-todo-input"
            value={editTodoInput}
            onChange={event => setEditTodoInput(event.target.value)}
          />
        ) : (
          <>
            <input
              type="checkbox"
              className="todo-checkbox"
              checked={isChecked}
              onChange={onToggleCheckbox}
            />
            <p className={titleClassName}>{updatedTitle}</p>
          </>
        )}
      </div>
      <div className="btns-container">
        <button className="edit-btn" type="button" onClick={onClickEdit}>
          {isEditable ? 'Save' : 'Edit'}
        </button>
        <button
          type="button"
          className="delete-btn"
          onClick={() => deleteTodoItem(id)}
        >
          Delete
        </button>
      </div>
    </li>
  )
}

export default TodoItem
