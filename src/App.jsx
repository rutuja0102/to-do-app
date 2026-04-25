import { useState } from 'react'
import './App.css'
import TodoInput from './assets/TodoInput'
import ToDoDisplay from './assets/ToDoDisplay'

function App() {

  const [todoList,setTodoList]=useState([])

  function addTodo(inputTask){
    console.log(inputTask)
    setTodoList([...todoList,inputTask])
  }

  function deltask(i){
    let newTodolist=[...todoList]
    newTodolist.splice(i,1)
    setTodoList(newTodolist)
  }

  return (
    <>
      <h1>ToDo App</h1>
      <TodoInput addTodo={addTodo}/>
      {
        todoList.map((t,i)=>{
          return(
            <ToDoDisplay key={1} item={t} index={i} deltask={deltask}/>
          )
        })
      }
    </>
  )
}

export default App
