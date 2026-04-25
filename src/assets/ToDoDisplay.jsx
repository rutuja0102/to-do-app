import React from 'react';

function ToDoDisplay({ item, index, deltask }) {
  return (
    <div> 
      <ul>
        <li>{item}</li>
        <i 
          className="fa-solid fa-trash"
          onClick={() => deltask(index)}
        ></i>
      </ul>
    </div>
  );
}

export default ToDoDisplay;
