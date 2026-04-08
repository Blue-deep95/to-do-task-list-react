
// This is a page for editing tasks already entered
import axios from 'axios'

export default function EditDialog({ dataObj, setTaskList, setIsDialogOpen, getTasks }) {

    // special edit function 
    function updateTask() {

        axios.put(`http://localhost:3000/update-task/${dataObj._id}`, dataObj)
            .then(res => {
                console.log('Note updated succesfully')
                getTasks()
                // after we get tasks from the server we try to close the dialogbutton
                setIsDialogOpen(null)
            })
            .catch(err => console.log("Error in update-task", err))

    }

    // a special function to handleChanges and update tasks each one
    function handleChange(e) {
        setIsDialogOpen(prev => ({ ...prev, title: e.target.value }))
    }


    // a const that determines whether modal should open or not
    const open = dataObj ? '' : 'hidden'

    return (
        <div className={`${open} fixed inset-0 flex items-center justify-center bg-black/40`}>
            <div className="flex max-w-md min-w-md flex-col gap-3 bg-white p-4">
                <h1 className="text-3xl font-semibold">Edit Task</h1>
                <input type="text" className="rounded-lg border px-4 py-2" value={dataObj ? dataObj?.title : ""} onChange={handleChange} />

                <div className="flex justify-end gap-3">
                    <button className="rounded-lg bg-blue-800 px-4 py-2 text-white" onClick={() => setIsDialogOpen(null)} >Cancel</button>
                    <button className="rounded-lg bg-blue-800 px-4 py-2 text-white" onClick={updateTask} >Save</button>
                </div>
            </div>
        </div>
    )
}
