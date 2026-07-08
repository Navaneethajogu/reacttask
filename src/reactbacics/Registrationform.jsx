import React, { useState, useRef, useEffect } from "react";

// Reusable Component (props.children)
function FormField({ label, children }) {
  return (
    <>
      <label>{label}</label>
      <br />
      {children}
      <br />
      <br />
    </>
  );
}

// Child Component
function RegistrationForm({
  form,
  setForm,
  hobbies,
  setHobbies,
  submit,
  nameRef,
}) {
  return (
    <>
      <FormField label="Name">
        <input
          ref={nameRef}
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />
      </FormField>

      <FormField label="Email">
        <input
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />
      </FormField>

      <FormField label="Age">
        <input
          value={form.age}
          onChange={(e) =>
            setForm({ ...form, age: e.target.value })
          }
        />
      </FormField>

      <h3>Hobbies</h3>

      {hobbies.map((hobby, index) => (
        <div key={index}>
          <input
            value={hobby}
            onChange={(e) => {
              const copy = [...hobbies];
              copy[index] = e.target.value;
              setHobbies(copy);
            }}
          />
          <button
            onClick={() =>
              setHobbies(hobbies.filter((_, i) => i !== index))
            }
          >
            Remove
          </button>
        </div>
      ))}

      <button onClick={() => setHobbies([...hobbies, ""])}>
        Add Hobby
      </button>

      <br />
      <br />

      <button onClick={submit}>Submit</button>
    </>
  );
}

export default function App() {
  // Lifting State Up
  const [form, setForm] = useState({
    name: "",
    email: "",
    age: "",
  });

  const [hobbies, setHobbies] = useState([""]);
  const [msg, setMsg] = useState("");

  const nameRef = useRef();

  useEffect(() => {
    nameRef.current.focus();
  }, []);

  const submit = () => {
    if (!form.name) return alert("Enter Name");

    if (!/\S+@\S+\.\S+/.test(form.email))
      return alert("Invalid Email");

    if (Number(form.age) <= 10)
      return alert("Age must be greater than 10");

    console.log({ ...form, hobbies });

    setMsg("Registration Successful");

    setForm({
      name: "",
      email: "",
      age: "",
    });

    setHobbies([""]);

    nameRef.current.focus();
  };

  return (
    <>
      <h2>Registration Form</h2>

      <RegistrationForm
        form={form}
        setForm={setForm}
        hobbies={hobbies}
        setHobbies={setHobbies}
        submit={submit}
        nameRef={nameRef}
      />

      {msg && <h3>{msg}</h3>}
    </>
  );
}