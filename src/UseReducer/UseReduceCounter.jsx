import React, { useReducer } from "react";

const UseReduceCounter = () => {
  const [state, dispatch] = useReducer(
    (state, action) => {
       
       
      switch (action.type) {
        case "increment":
              const newCount=state.count+1
          return {
            ...state,
            count:  newCount>5 ?state.count:state.count + 1,
            error: newCount>5 ?"maximum limit reached":null,
          };
        case "decrement":
              const newCount1=state.count-1
          return {
            ...state,
            count:  newCount1<0 ?state.count:state.count - 1,
            error: newCount1<0 ?"minimum limit reached":null,
          };
      }
    },
    {
      count: 0,
      error: null,
    }
  );
  return (
    <div>
      <h1>count : {state && state.count}</h1>
      <h1>{state.error && state.error}</h1>
      <button
        onClick={() => {
          dispatch({
            type: "increment",
          });
        }}
      >
        increment
      </button>
      <button
        onClick={() => {
          dispatch({
            type: "decrement",
          });
        }}
      >
        decrement
      </button>
    </div>
  );
};

export default UseReduceCounter;
