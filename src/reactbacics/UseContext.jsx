import React from 'react'

// const A = () => {
//     const parent="parent component data"
//   return (
//     <div>
//       <B value={parent} />
//     </div>
//   )
// }
// function B({value}){
//     return(
//         <div>
//             <h1>child component</h1>
//             <C value={value} />
//         </div>
//     )
// }
// function C({value}){
//     return(
//         <div>
//             <h2>grandchild component</h2>
//             <D value={value} />
//         </div>
//     )
// }
// function D({value}){
//     return(
//         <div>
//             <h3>great-grandchild component</h3>
//             <h5>i have received the data from parent component: {value}</h5>
//         </div>
//     )
// }
// export default A;

//////////////////////////////////////////////
import {useContext} from 'react'
const Context = React.createContext();

const UseContext = () => {
    // const data = 20;
    const data = {id:1,name:'loky',age:22};
  return (
    
    <div>
        <Context.Provider value={data}>
            <E/>
            </Context.Provider>
    </div>
  )
}
 
 
 function A(){
    return 'Acomponent'
 }
  function E(){
    const  data = useContext(Context);
    return(
        <div>
        <h1> ID:{data.id}</h1>
        <h1>NAME:{data.name}</h1>
        <p>AGE:{data.age}</p>
        </div>
    )
  }
export default UseContext;

