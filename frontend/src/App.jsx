import { useState, useEffect } from 'react'
import './App.css'

function App() {
const [task, setTask] = useState('')
const [tasks, setTasks] = useState([])
const [editId, setEditId] = useState(null)
const [filter, setFilter] = useState('all')
const [serverMessage, setServerMessage] = useState('')
const [message, setMessage] = useState('')
const [messageType, setMessageType] = useState('')
const [loading, setLoading] = useState(true)
const [busy, setBusy] = useState(false)

// Display success and error messages
function showMessage(text, type) {
setMessage(text)
setMessageType(type)
}

// Check backend connection and load tasks
useEffect(() => {
async function initializeApp() {
try {
const response = await fetch('http://localhost:5000/')

    if (!response.ok) {
      throw new Error('Backend is not responding')
    }

    const data = await response.text()
    setServerMessage(data)

    await loadTasks()
  } catch (error) {
    console.error('Backend error:', error)
    showMessage('Cannot connect to the server. Please try again.', 'error')
  } finally {
    setLoading(false)
  }
}

initializeApp()

}, [])

// Get tasks from MongoDB
async function loadTasks() {
const response = await fetch('http://localhost:5000/api/tasks')

if (!response.ok) {
  throw new Error('Could not load tasks')
}

const data = await response.json()
setTasks(data)

}

// Add or update a task
async function addTask() {
const trimmedTask = task.trim()

if (!trimmedTask) {
  showMessage('Please enter a task before saving.', 'error')
  return
}

setBusy(true)
setMessage('')

try {
  const url = editId
    ? `http://localhost:5000/api/tasks/${editId}`
    : 'http://localhost:5000/api/tasks'

  const response = await fetch(url, {
    method: editId ? 'PUT' : 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: trimmedTask })
  })

  if (!response.ok) {
    throw new Error('Could not save task')
  }

  setTask('')
  setEditId(null)

  await loadTasks()

  showMessage(
    editId ? 'Task updated successfully!' : 'Task added successfully!',
    'success'
  )
} catch (error) {
  console.error('Save task error:', error)
  showMessage('Could not save task. Please try again.', 'error')
} finally {
  setBusy(false)
}

}

// Delete a task
async function deleteTask(id) {
setBusy(true)
setMessage('')

try {
  const response = await fetch(
    `http://localhost:5000/api/tasks/${id}`,
    { method: 'DELETE' }
  )

  if (!response.ok) {
    throw new Error('Could not delete task')
  }

  if (editId === id) {
    setEditId(null)
    setTask('')
  }

  await loadTasks()
  showMessage('Task deleted successfully!', 'success')
} catch (error) {
  console.error('Delete task error:', error)
  showMessage('Could not delete task. Please try again.', 'error')
} finally {
  setBusy(false)
}

}

// Mark task completed or pending
async function toggleTask(item) {
setBusy(true)
setMessage('')

try {
  const response = await fetch(
    `http://localhost:5000/api/tasks/${item._id}`,
    {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed: !item.completed })
    }
  )

  if (!response.ok) {
    throw new Error('Could not update task')
  }

  await loadTasks()
  showMessage('Task status updated!', 'success')
} catch (error) {
  console.error('Update task error:', error)
  showMessage('Could not update task. Please try again.', 'error')
} finally {
  setBusy(false)
}

}

// Select a task to edit
function editTask(item) {
setTask(item.title)
setEditId(item._id)
setMessage('')
}

// Cancel editing
function cancelEdit() {
setTask('')
setEditId(null)
setMessage('')
}

// Filter tasks
const filteredTasks = tasks.filter((item) => {
if (filter === 'completed') return item.completed
if (filter === 'pending') return !item.completed
return true
})

return (
<div className="app">
<h1>TaskFlow</h1>
<p>Manage your daily tasks easily.</p>
<p>{serverMessage}</p>

  <div className="task-box">
    <h2>Welcome to TaskFlow!</h2>

    <input
      type="text"
      placeholder="Enter your task"
      value={task}
      maxLength={100}
      disabled={busy}
      onChange={(e) => setTask(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' && !busy) addTask()
      }}
    />

    <button onClick={addTask} disabled={busy}>
      {busy ? 'Please wait...' : editId ? 'Save Changes' : 'Add Task'}
    </button>

    {editId && (
      <button onClick={cancelEdit} disabled={busy}>
        Cancel
      </button>
    )}

    {message && (
      <p
        role="status"
        style={{
          color: messageType === 'success' ? 'green' : 'red'
        }}
      >
        {message}
      </p>
    )}

    <h3>My Tasks</h3>

    <div>
      <button onClick={() => setFilter('all')} disabled={busy}>All</button>
      <button onClick={() => setFilter('pending')} disabled={busy}>Pending</button>
      <button onClick={() => setFilter('completed')} disabled={busy}>Completed</button>
    </div>

    {loading ? (
      <p>Loading tasks...</p>
    ) : filteredTasks.length === 0 ? (
      <p>No tasks found.</p>
    ) : (
      filteredTasks.map((item) => (
        <div key={item._id}>
          <input
            type="checkbox"
            checked={item.completed}
            disabled={busy}
            onChange={() => toggleTask(item)}
          />

          <span>
            {item.completed ? 'Completed: ' : ''}
            {item.title}
          </span>

          <button onClick={() => editTask(item)} disabled={busy}>
            Edit
          </button>

          <button onClick={() => deleteTask(item._id)} disabled={busy}>
            Delete
          </button>
        </div>
      ))
    )}
  </div>
</div>

)
}

export default App