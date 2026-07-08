import React, { useState } from 'react'


const Form = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: ''
  });
  const[error,setError] =useState("")



   const upDateForm = (e)=>{
    setFormData({...formData, [e.target.name]:e.target.value})
   }
  // const submitForm = (e)=>{
  //   e.preventDefault();
  //   alert('sucessfullly submitted')
  
  const validateForm=(e)=>{
    if(formData.name===""){
      setError("Name should not be empty")
    }
    else if (formData.name.length<4){
      setError("Name must be at least 4 characters long")
    }
    else if(formData.name.length>8){
      setError("Name must be at most 8 characters long")
    }
    else{
      setError("good name")
    }
    
  };
  return (
    <div>
      <form>
      {/* <form onSubmit={submitForm}> */}
      Name: <input type='text'
      placeholder='Enter your name'
      name='name'
      value={formData.name}
      onChange={upDateForm}
      />
      Email: <input type='email'
      placeholder='Enter your email'
      name='email'
      value={formData.email}
      onChange={upDateForm}
      />
      Age: <input type='number'
      placeholder='Enter your age'
      name='age'
      value={formData.age}
      onChange={upDateForm}
      /><span style={{color:'red'}}>{error}</span>
      <button type='button' onClick={validateForm}>
        Submit
        </button>
      </form>
      <h1> {formData.name}!</h1>
      <h1>{formData.email}</h1>
      <h1>{formData.age}</h1>
    </div>
  )

};
export default Form;
