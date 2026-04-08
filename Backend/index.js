const express = require("express")
const mongoose = require("mongoose")
const cors = require('cors')

// need dotenv for use of env files 
require('dotenv').config()

const app = express()


app.use(cors())
app.use(express.json())

app.get("/health", async (req, res) => {
    res.json({ mesage: "Server is running Perfectly" })
})

app.get("/phani", async (req, res) => {
    res.json({ message: "Phani is a good boy" })
})

app.post("/multiply", async (req, res) => {
    const { a, b } = req.body
    const multiply = a * b
    res.json({ result: "Mutliplication of two numbers is " + String(multiply) })
})


const mongo_url = process.env.MONGODB_URL

const connectDB = async () => {
    try {
        const connect = await mongoose.connect(mongo_url)
        console.log("MongoDB connected succesfully")
    }
    catch (err) {

        console.log("Mongodb connnection failed -->", err)

    }
}

// call the connectdb function
connectDB()

const todoSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    status: {
        type: Boolean,
        required: true
    },
    date: {
        type: Date,
        default: Date.now
    }
})

// get the model
const ToDo = mongoose.model("todo", todoSchema)

app.post("/addtask", async (req, res) => {

    try
    {
        const { title, status } = req.body
        if (!title){
            return res.status(300).json({message:"Bad request task details required"})
        }

    const newTodo = new ToDo({
        title,
        status
    })

    newTodo.save()

    return res.status(200).json({ message: "Task created succesfully" })}
    catch(err){
        console.log("Error in /addtask route -->",err)
        return res.status(500).json({message:"Interval server error"})
    }
})

// get route
app.get("/get-task", async (req, res) => {
    try {

        const toDoList = await ToDo.find()

        return res.status(200).json(toDoList)
    }
    catch (err) {
        console.log(err)
        return res.status(500).json({ message: "internal server error", error: err.message })
    }
})


// update tasks
app.put("/update-task/:id", async (req, res) => {
    console.log("update api is working")

    const taskId = req.params.id

    const updateTask = await ToDo.findByIdAndUpdate(taskId, req.body, { new: true })

    return res.status(200).json({ message: 'Task updated succesfully', updateTask })

})

// delete tasks
app.delete("/delete-task/:id", async (req, res) => {
    try {
        const id = req.params.id

        const deleteTask = await ToDo.findByIdAndDelete(id)

        return res.status(200).json({ message: "task deleted succesfully", deleteTask })
    }

    catch (err) {
        console.log('Error in delelte-taks route', err)
        return res.status(500).json({ message: "internal server error" })
    }

})


app.listen(3000, () => console.log("Server is running on Port", 3000))