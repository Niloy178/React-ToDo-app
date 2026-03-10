import React, { useEffect, useState } from 'react'
import './home.css'
import TaskForm from '../compponents/TaskForm'
import TaskList from '../compponents/TaskList'
import ArchiveTasks from '../compponents/ArchiveTasks'
import Navbar from '../compponents/Navbar'
import { useLoaderData } from 'react-router-dom'


const Home = () => {

    const {tasks: initialTasks, archivedTasks: initialArchivedTasks} = useLoaderData()

    const [tasks, setTasks] = useState(initialTasks)

    const [archivedTasks, setArchivedTasks] = useState(initialArchivedTasks)


    

    const addTask = (task)=>setTasks([...tasks,task])

    const updateTask = (updatedTask)=>{
        setTasks(
            tasks.map((task)=>(task.id===updatedTask.id?updatedTask:task))
        )
    }

    const removeTask = (id)=>{
        setTasks(
            tasks.filter((task)=>task.id!=id)
        )
    }

    const archiveTask = (id)=>{
        const getThetask = tasks.find((task)=>(task.id==id))
        setArchivedTasks([...archivedTasks, getThetask])
        removeTask(id) 
    }

    const [filter, setFilter] = useState({
        completed: 'all',
        priority: 'all',
        deadline: null
    })

    useEffect(()=>{
        localStorage.setItem('tasks', JSON.stringify(tasks))
        // console.log(localStorage.getItem('tasks'))
    },[tasks])

    useEffect(()=>{
        localStorage.setItem('archivedTasks', JSON.stringify(archivedTasks))
    }, [archivedTasks])


    const filteredTasks = tasks.filter((task)=>{
        // Filter here
        const byCompletion = filter.completed==='all' || task.completed === (filter.completed==='true')

        const byPriority = filter.priority==='all' || task.priority == filter.priority
        
        const byDeadline = !filter.deadline || new Date(task.deadline) <= new Date(filter.deadline)

        return byCompletion && byPriority && byDeadline
    })

  return (
    
    <div className='app'>
        <h1> ToDo List </h1>
        <TaskForm addTask={addTask}></TaskForm>
        <div className="filters">
            <label>
                Completion:
                <select onChange={(e)=>setFilter({...filter, completed: e.target.value})}>
                    <option value='all'>All</option>
                    <option value='true'>Completed</option>
                    <option value='false'>Incompleted</option>
                </select>
            </label>
            <label>
                Priority:
                <select onChange={(e)=>setFilter({...filter, priority: e.target.value})}>
                    <option value='all'> All </option>
                    <option value='high'> High </option>
                    <option value='medium'> Medium </option>
                    <option value='low'> Low </option>
                </select>
            </label>
            <label>
                Deadlines:
                <input type='date' onChange={(e)=>setFilter({...filter, deadline: e.target.value})} />
            </label>
            
        </div>
        <TaskList archiveTask={archiveTask} removeTask={removeTask} tasks={filteredTasks} updateTask={updateTask}></TaskList>
        <ArchiveTasks archivedTasks={archivedTasks}></ArchiveTasks>
    </div>
    
  )
}

export default Home