import React from 'react'

const TodoList = (props) => {
    const {todos,setTodos} = props;
    const handleDelete =(index) => {
      const newTodos =todos.filter((v,index)=>index!==index);
      setTodos(newTodos);
    };
  return (
    <div>
      <h1>Todo List</h1>
      <ul>
        {todos.map((v, index) => (
          <li key={v}>{v}<button onClick={()=>handleDelete(index)}>delete</button></li>
        ))}
      </ul>
    </div>
  )
}

export default TodoList
