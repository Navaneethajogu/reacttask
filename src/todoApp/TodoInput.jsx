import React,{useState} from 'react'

const TodoInput = (props) => {
    const [input,setInput] = useState("")
    const{todos,setTodos} = props;
    const addTodo =()=>{
        const trim=input.trim();
        if (trim.length>0){
            setTodos([...todos, trim]);
            setInput("");
        }
    }
  return (
    <div>
      <input 
        type="text" 
        placeholder='enter your todos' 
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={addTodo}>add todo</button>
    </div>
  )
}

export default TodoInput
