import React, { useState } from 'react'

function TodoInput({addTodo}) {
    const [inputTask,setInputTask]=useState("")
  return (
    <div>
        <input type="text" placeholder='Enter Task'
        value={inputTask} onChange={(e)=>setInputTask(e.target.value)}/>
        <button onClick={()=>{addTodo(inputTask);setInputTask("")}}>ADD</button>      
    </div>
  )
}

export default TodoInput
