import React, { useState } from 'react'

const App = () => {

  const [task, setTask] = useState("")
  const [tasks, setTasks] = useState([])

  function addTask(){
    if(task == ""){
      return
    }
    setTasks(
      [...tasks, task]
    )
    setTask("")
  }

  function deleteTask(index){
    const updatedTasks = tasks.filter((_, i) => i!=index)
    setTasks(updatedTasks)
  }

  return (
    <div>
      <h1>To do list</h1>

      <input type="text" placeholder='Enter a task' value={task}
       onChange={(e)=> setTask(e.target.value)}/>

      <button onClick={addTask}>Add</button>

      <br />
      <p>Number of tasks: {tasks.length}</p>
      <ul>
        {
          tasks.map((item, index) => (
            <li key={index}>{item}  <button onClick={()=>deleteTask(index)}>Delete</button></li>
          ))
        }
      </ul>
    </div>
  )
}

export default App
