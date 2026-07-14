import React, { useEffect, useState } from "react";

//usestate()
//useEffect()
//hook

const Counter = () => {
  const [count, setCount] = useState(0);
  const [data, setData] = useState([]);

  useEffect(() => {
    document.title = `You clicked ${count} times`;
  }, [count]);

  useEffect(() => {
    fetch("https://api.artic.edu/api/v1/artworks")
      .then((res) => res.json())
      .then((data) => setData(data));
      console.log(data)
  }, []);

  function increment() {
    setCount(count + 1);
  }

  return (
    <>
      <div>Count: {count}</div>
      <button onClick={increment}>Click me</button>
      <p>You clicked {count} times</p>
    </>
  );
};

export default Counter;
