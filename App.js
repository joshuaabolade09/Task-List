import { useState } from 'react';
import './index.css';


const initialTasks = [
  { id: 1, title: "Design UI layout", hours: 2, completed: true },
  { id: 2, title: "Build task form", hours: 1, completed: false },
  { id: 3, title: "Connect state logic", hours: 3, completed: false },
];

export default function App() {

  const [task, setTask]= useState(initialTasks)
  function AddTask( newTask){
   
    setTask((prevTask)=> [...prevTask, newTask])

   }

 function handleToggleTask(id) {
  setTask(prevTasks =>
    prevTasks.map(task =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    )
  );
}

function deleteTask(id){
  setTask(prevTask=>(prevTask.filter(task=> task.id!== id)))
}


  return (

  

    <div className='app'>
      <h1>Hello how are you doing</h1>
      <TaskForm AddTask={AddTask} />
      <TaskList task={task} handleToggleTask={handleToggleTask} deleteTask={deleteTask} />
      <Stats task={task} />
    </div>
  );
}

function TaskForm({AddTask}) {

  
  const [title, setTitle] = useState('')
  const [hours, setHours] = useState(" ")

  function handleForm(e){
    e.preventDefault()

    if (!title || !hours) return

    const newTask ={
      id:Date.now(),
      title,
      hours:Number(hours),
      completed:false,
    }
    AddTask(newTask)
    setHours("")
    setTitle("")

  }


   

  return (
    <div >
      <form className='form' onSubmit={handleForm}>
      <input
        type="text"
        placeholder="Task Title"
        value={title}
        onChange={(e)=>setTitle(e.target.value)}
        
      />
        <input
        type="number"
        placeholder="Estimated Hours"
         value={hours}
        onChange={(e)=>setHours(Number(e.target.value))}
        
      />
      <button >Add Task</button>
      </form>
    </div>
  );
}

function TaskList({task, handleToggleTask, deleteTask}){

  return (
    <div className='task-list'>
      {task.map((task)=>
      <div className='task' key={task.id}>
        <input type='checkbox' className='task done' checked={task.completed} onChange={()=> handleToggleTask(task.id)}/>
        <span className='task-title' >{task.title} </span>
         <span className='task-hours'>{task.hours}</span>
         <button onClick={()=>deleteTask(task.id)}>Delete</button>

      </div>
      )}
       </div>
  )
}

function Stats({ task }) {
  const totalTask = task.length;
  const taskCompleted = task.filter(task => task.completed).length;
  const taskPending = totalTask - taskCompleted;

  return (
    <ul className="stats">
      <li className="stat-item">Total task: {totalTask}</li>
      <li className="stat-item">Completed: {taskCompleted}</li>
      <li className="stat-item">Pending: {taskPending}</li>
    </ul>
  );
}