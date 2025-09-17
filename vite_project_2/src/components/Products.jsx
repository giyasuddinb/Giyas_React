import React from 'react';

const Products = (props) => {
  return (
    <div>
      <h2>Name: {props.product.name}</h2>
      <p>Price: {props.product.price}</p>
      <button onClick={props.alert}>Click Me</button>
    </div>
  );
};

export default Products;
