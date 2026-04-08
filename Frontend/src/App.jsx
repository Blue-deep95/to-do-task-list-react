import React, { useEffect, useRef, useState } from 'react'
import axios from 'axios'
import EditorDialog from './components/EditDialog.jsx'

const App = () => {

  //const tasks = [{ _id: '1', title: 'abc', status: true }, { _id: '2', title: 'abc', status: true }, { _id: '3', title: 'abc', status: true }]

  // this useState accepts the current input value to add to db
  const [currentTask, setCurrentTask] = useState("")

  // create the state that determines whether a dialog is open
  // and also sets a new object inside it
  const [isDialogOpen, setIsDialogOpen] = useState(null)

  // task list state
  const [taskList, setTaskList] = useState([])

  // create a special usestate variable that counts upward repeatedly after each update 
  // it determines when the useEffect must run to get-Tasks from the server
  // we will change the useRef only at the end of updating,deleting items or creating items
  const [getTaskState, setGetTaskState] = useState(0)

  //console.log(taskList)

  // The function that continually fetches get-tasks from the server
  function getTasks() {

    // a function to get tasks from the server
    axios.get('http://localhost:3000/get-task')
      .then(res => setTaskList(res.data))
      .catch(err => console.log("Error when getting tasks -->", err))

  }

  useEffect(() => {
    // Run getTasks whenver any data changes 

    getTasks()

  }, [getTaskState])

  // this function add tasks to the db
  function addTask(e) {

    // post the current task to db
    axios.post("http://localhost:3000/addtask", { title: currentTask, status: false })
      .then(res => {
        console.log('task added succesfully', res)
        setGetTaskState((prev) => prev + 1)

      })
      .catch(err => console.log('Error in frontend add-task', err))

    // after adding add-tasks run getTasks automatically update tasks

  }

  // function to delete tasks
  function deleteTask(id) {

    axios.delete(`http://localhost:3000/delete-task/${id}`)
      .then(res => {
        // again run getTasks
        setGetTaskState(prev => prev + 1)

        console.log('Task deleted succesfully')
      })
      .catch(err => console.log('Error in frontend delete tasks', err))



  }




  return (
    <div className='bg-gray-200 min-h-screen flex flex-col items-center justify-center'>
      <div className='flex flex-col items-center justify-center p-5 gap-3 bg-white rounded-2xl min-w-150 '>
        <div className='w-full'>
          <h2 className='font-bold text-2xl w-full'>
            To Do List
          </h2>
        </div>
        <div className='flex  gap-1 items-center w-full'>

          <input type="text" placeholder='Add task' className='flex-1 border rounded-xl p-2' onChange={(e) => (setCurrentTask(e.target.value))} />
          <button
            onClick={addTask}
            className='border-2 p-2 bg-blue-700 text-white rounded-xl '>Add task</button>

        </div>

        {
          taskList.map((item) => (
            <div className='flex  gap-1 border border-gray-400  rounded-lg w-full items-center flex-wrap' key={item._id}>
              
              <p
                className='flex-1 p-2'
              >{item.title} </p>
              <button
                className=' p-2  text-blue-500 '
                onClick={() => setIsDialogOpen(item)}
              >Edit</button>
              <button
                className=' p-2  text-red-500'
                onClick={() => deleteTask(item._id)}

              >Delete</button>
            </div>

          ))
        }
        <EditorDialog
                dataObj={isDialogOpen}
                setIsDialogOpen={setIsDialogOpen}
                getTasks={getTasks} 
                />



      </div>
    </div>
  )
}

export default App
