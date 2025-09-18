import React from "react";

const Search = ({ onChange }) => {
  console.log("inside search");
  return (
    <input
      type="text"
      placeholder="search users... "
      onChange={(text) => onChange(text.target.value)}
    />
  );
};

export default React.memo(Search);
