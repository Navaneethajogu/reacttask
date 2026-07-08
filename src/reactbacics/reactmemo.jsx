import React,{useState,useMemo} from 'react'

const reactmemo = () => {
    const[number,setNumber ] =useState(0);
    const[a,setA ] =useState(0);
    const[b,setB ] =useState(0);
    const[count,setCount] =useState(0);

    const mulValue = useMemo(()=>{
                  return  multiply(b)
    },[b])

    const addValue = useMemo(()=>{
                    return add(a)
    },[a])
 
    const sqareValue = useMemo(()=>{
                    return  sqare(number)
    },[number])
  return (
    <div>
    sqare: <input type="text "value={number} onChange={(e) => setNumber(e.target.value)} />
    add: <input type="text"value={a} onChange={(e) => setA(e.target.value)} />
    mul: <input type="text"value={b} onChange={(e) => setB(e.target.value)} />
         <button onClick={() => setCount(count + 1)}>Increment</button>
         <h1>{count}</h1>
         <h1>square: {sqareValue}</h1>
         <h1>add: {addValue}</h1>
         <h1>multiply: {mulValue}</h1>
    </div>
  )
}
 function sqare(number){
    return number*number;
 }
 function add(a){
    return a+12;
 }
 function multiply(b){
    return b*12;
 }
export default reactmemo
