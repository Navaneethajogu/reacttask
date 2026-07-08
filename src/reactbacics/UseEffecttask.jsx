import React ,{useState,useEffect} from 'react'

// const UseEffecttask = () => {

//   const[count,setCount] = useState(0);
//   const[mul,setMul] = useState(0);

//   useEffect(  ()=>{      //ekkada manam useEffect manam cll cheyakunaa increment chesthe useeffect kuda update avuthundhi
//     // setMul(count*5)
//     if(count ===4){
//       setCount(0)
//     }
//   },[count])
//   return (
//     <div>
//       <p>Count: {count}</p>
//       <p>Mul: {mul}</p>
//       <button onClick={() => setCount(count + 1)}>
//         Increment
//       </button>
//     </div>
//   )
// }

// export default UseEffecttask;
///////this is the didmount phase of class component life cycle


//////////////////////////////////////////////////////////

// const UseEffecttask = () => {

//   const[count,setCount] = useState(0);


//   useEffect(()=>{
//     setTimeout(()=>{
//        setCount(count+1)
//     },5000)

//   },[])
//   return (
//     <div>
//       <p>Count: {count}</p>
      
//     </div>
//   )
// }

// export default UseEffecttask
/////this is didupdate phase of class component life cycle///////
/////////////////////////////////////////////////////

const UseEffecttask = () => {

  const[count,setCount] = useState(0);


  useEffect(()=>{
     let timer =setTimeout(()=>{
       setCount(count+1)
    },5000)
    return () => {//////edhi clean ayinattu screenlo kanapadadu kani memory lo clean avuthundhi
      clearTimeout(timer);
    };

  },[])
  return (
    <div>
      <p>Count: {count}</p>
      
    </div>
  )
}

export default UseEffecttask

////this is component willunmount phase of classcomponent life cycle //////