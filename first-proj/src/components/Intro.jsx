import React from "react";

const Intro = () => {
  const age = 22;
  const name = "Hassan";

  return (
    <>
      <h2 className="heading">My Intro</h2>
      <div>
        My name is {name} and my age is {age - 2}
      </div>
    </>
  );
};

export default Intro;
