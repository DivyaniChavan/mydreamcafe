import React from "react";

function MenuItem({ image, name, price }) {
  return (
    <div className="menuItem">
      <img src={image} alt={name} />
      <p> Rs.{price} </p>
      <h1> {name} </h1>
      
    </div>
  );
}

export default MenuItem;