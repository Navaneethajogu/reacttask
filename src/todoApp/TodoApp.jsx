import React,{useState} from 'react'

import TodoInput from './TodoInput';
import TodoList from './TodoList';

const TodoApp = () => {
    const [todos,setTodos] = useState([])
  return (
    <div>
      <h1>Todo App</h1>
      <TodoInput todos={todos} setTodos={setTodos} />
      <TodoList todos={todos} setTodos={setTodos} />
    </div>
  )
}

export default TodoApp
