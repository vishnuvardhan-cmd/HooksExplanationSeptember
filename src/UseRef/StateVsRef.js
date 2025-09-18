import React, { useRef, useState } from "react";

/**
 *
 * @returns
 * Ref change doesn't re render the component
 * ref value will be updated instantly without re render but it doesn't used in return statement
 */
const StateVsRef = () => {
  const [count, setCount] = useState(0);
  let counter = useRef(0);

  const handleIncrement = () => {
    setCount(count + 1);
    counter.current++;

    /**
     * state changes will be updated and available in the new render only
     * so the initial count console.log will be zero and in next render it will be 1 at that time
     * in ui it will shown as 2
     *
     * whereas coming to ref the value will be updated instanly it will be two in console.log
     */
    console.log(count);
    console.log(counter.current);
  };
  return (
    <div>
      <h1>count : {count}</h1>
      <button onClick={() => handleIncrement()}>increment</button>
    </div>
  );
};

export default StateVsRef;
