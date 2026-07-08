import React, { useReducer } from "react";

const initialState = {
  count: 5,
};

const Reducer = (state, action) => {
  if (action.type === "INCREMENT") {
    return {
      count: state.count + 1,
    };
  }

  if (action.type === "DECREMENT") {
    return {
      count: state.count - 1,
    };
  }

  if (action.type === "RESET") {
    return initialState;
  }

  return state;
};

const UseReducer = () => {
  const [state, dispatch] = useReducer(Reducer, initialState);

  return (
    <div>
      <h1>Demo useReducer</h1>
      <p>COUNT: {state.count}</p>

      <button onClick={() => dispatch({ type: "INCREMENT" })}>+</button>

      <button onClick={() => dispatch({ type: "DECREMENT" })}>-</button>

      <button onClick={() => dispatch({ type: "RESET" })}>Reset</button>
    </div>
  );
};

export default UseReducer;