import React, { useState } from 'react';

const Counter = () => {
  const [price, setPrice] = useState(10);

  const increasePrice = () => {
    const newPrice = price + 1;
    setPrice(newPrice);
  };

  const dicreasePrice = () => {
    const newPrice = price - 1;
    setPrice(newPrice);
  };

  return (
    <div>
      <h2>Price: {price} </h2>
      <button onClick={increasePrice}>Increase </button> &nbsp; &nbsp; &nbsp;
      <button onClick={dicreasePrice}>Dicrease </button>
    </div>
  );
};

export default Counter;
