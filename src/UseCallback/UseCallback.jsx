import React, { useCallback, useState } from "react";
import Search from "./Search";

const allusers = ["krishna", "naresh", "srinath", "keshava", "sham"];
const UseCallback = () => {
  const [users, setUsers] = useState(allusers);

  const handleSearch = useCallback(
    (text) => {
      setUsers(users.filter((user) => user.includes(text)));
    },
    [users]
  );
  return (
    <div>
      <Search onChange={handleSearch} />

      <ul>
        {users.map((user, index) => {
          return <li key={index}>{user}</li>;
        })}
      </ul>
    </div>
  );
};

export default UseCallback;
