import React ,{useRef,useEffect} from 'react'

// const UseRef = () => {
//   const count = useRef(0);

//   const checkValue = () => {
//     count.current++;
//     console.log("count value:", +count.current)
//   }

//   return (
//     <div>
//       <h1>{count.current}</h1>
//       <button onClick={checkValue}>Check Value</button>
//     </div>
//   )
// }

// export default UseRef


//////////////////////////////////////////////////


const UseRef = () => {
    const inputValue = useRef(null);

    
    useEffect(()=>{
         console.log(inputValue.current);
        inputValue.current.focus();
    },[]);
  return (
    <div>
      <input type="text" ref={inputValue}/>
      
      <button>submit</button>
    </div>

  )
}

export default UseRef;
