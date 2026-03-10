import React, { useState } from 'react'

const TaskForm = ({addTask})=>{
    const [description, setDescription] = useState('')
    const [deadline, setDeadline] = useState('')
    const [priority, setPriority] = useState('low')
    const [completed, setCompleted] = useState(false)

    const handleSubmit = (e)=>{
        e.preventDefault()
        const newTask = {
            id: Date.now(),
            description,
            deadline,
            priority,
            completed,
        }
        console.log(newTask)
        addTask(newTask)

        setDescription('')
        setDeadline('')
        setPriority('')
        setCompleted('')
    }
    return (
        <form onSubmit={handleSubmit}>
            <input type='text' value={description} placeholder='Task Description' onChange={(e)=>setDescription(e.target.value)} required />
            <input type='date' value={deadline} onChange={(e)=>setDeadline(e.target.value)} required />
            <select value={priority} onChange={(e)=>setPriority(e.target.value)}>
                <option value='low'>Low</option>
                <option value='medium'>Medium</option>
                <option value='high'>High</option>
            </select>
            <label>
                Completed:
                <input type='checkbox' checked={completed} onChange={(e)=>setCompleted(e.target.checked)} />
            </label>
            <button type='submit'> Add Task </button>
        </form>
    )
}

export default TaskForm