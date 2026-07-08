import React, { useState } from 'react'
import Reactmemochild1 from './Reactmemochild1';
import Reactmemochild2 from './Reactmemochild2';

const Reactmomohoc = () => {
    console.log("parent component render-1")
    const [count,setCount] = useState(0);
  return (
    <div>
      <p>Parent: {count}</p>
      <Reactmemochild1 p={1}/>
      <Reactmemochild2 p={2}/>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  )
}

export default Reactmomohoc;
