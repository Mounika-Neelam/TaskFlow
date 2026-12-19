import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import Task from './models/Task.js'

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())

// Connect to MongoDB Atlas
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected successfully!')
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error.message)
  })

// Test backend
app.get('/', (req, res) => {
  res.send('TaskFlow Backend is running!')
})

// Get all tasks
app.get('/api/tasks', async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 })
    res.json(tasks)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Add a new task
app.post('/api/tasks', async (req, res) => {
  try {
    const { title } = req.body

    if (typeof title !== 'string' || !title.trim()) {
      return res.status(400).json({
        message: 'Task title is required'
      })
    }

    const task = await Task.create({
      title: title.trim()
    })

    res.status(201).json(task)
  } catch (error) {
    console.error('Add task error:', error)
    res.status(500).json({ message: error.message })
  }
})

// Update a task
app.put('/api/tasks/:id', async (req, res) => {
  try {
    const { title, completed } = req.body
    const updates = {}

    if (title !== undefined) {
      if (typeof title !== 'string' || !title.trim()) {
        return res.status(400).json({
          message: 'Task title is required'
        })
      }
      updates.title = title.trim()
    }

    if (completed !== undefined) {
      if (typeof completed !== 'boolean') {
        return res.status(400).json({
          message: 'Completed must be true or false'
        })
      }
      updates.completed = completed
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: 'No valid updates provided'
      })
    }

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    )

    if (!task) {
      return res.status(404).json({
        message: 'Task not found'
      })
    }

    res.json(task)
  } catch (error) {
    console.error('Update task error:', error)
    res.status(500).json({ message: error.message })
  }
})

// Delete a task
app.delete('/api/tasks/:id', async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id)

    if (!task) {
      return res.status(404).json({
        message: 'Task not found'
      })
    }

    res.json({
      message: 'Task deleted successfully'
    })
  } catch (error) {
    console.error('Delete task error:', error)
    res.status(500).json({ message: error.message })
  }
})

// Start server
const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`)
})