import React, { useEffect, useRef } from "react";

const InputRef = () => {
  const inputRef = useRef(null);
  useEffect(()=>{
    inputRef.current?.focus();
  })
  return (
    <div>
      <input ref={inputRef} type="text" placeholder="typesomething cool ...." />
    </div>
  );
};

export default InputRef;
