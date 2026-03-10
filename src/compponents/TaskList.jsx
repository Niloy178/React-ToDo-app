import React from 'react'

const TaskList = ({tasks, updateTask, removeTask, archiveTask}) => {

    const handleEdit = (task, field, value)=>{
        const updatedTask = {...task,[field]: value}
        updateTask(updatedTask)
    }
    return (
        <ul>
            {tasks.map((task)=>(
                <li key={task.id} className={`task ${task.completed?"completed":""}`}>
                <input name='description' type='text' onChange={(e)=>handleEdit(task, e.target.name, e.target.value)} value={task.description} />
                <input name='deadline' type='date' onChange={(e)=>handleEdit(task, e.target.name, e.target.value)} value={task.deadline} />
                <select name='priority' onChange={(e)=>handleEdit(task, e.target.name, e.target.value)} value={task.priority}>
                    <option value='low'>Low</option>
                    <option value='medium'>Medium</option>
                    <option value='high'>High</option>
                </select>
                <label>
                    completed:
                    <input name='completed' onChange={(e)=>handleEdit(task, e.target.name, e.target.checked)} type='checkbox' checked={task.completed}/>
                </label>
                <button onClick={(e)=>removeTask(task.id)}>Delete</button>
                <button onClick={(e)=>archiveTask(task.id)} id='archive-btn'>Archive</button>
            </li>
            ))}
        </ul>
    )
}

export default TaskList