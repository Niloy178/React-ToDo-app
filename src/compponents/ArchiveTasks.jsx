import React from 'react'

export const ArchiveTasks = ({archivedTasks}) => {
  return (
    <div>
        <h2>Archive Tasks</h2>
        <ul>
            {archivedTasks.map((task)=>(
                <li key={task.id} className='task archived'>
                    {task.description} - {task.deadline} - {task.priority} - {" "}
                    {task.completed?'completed':'Incomplete'}
                </li>
            ))}
        </ul>
    </div>
  )
}

export default ArchiveTasks
