import React from 'react'
import { useTasks } from '../hooks/useTasks'
import { useTaskStore } from '../store/taskStore'
import Loader from './Loader'

const TaskList = () => {
    const { data, isLoading, error } = useTasks();

    const filter = useTaskStore((state) => 
        state.filter);
    const search = useTaskStore((state) => 
        state.search);

    if (isLoading) return <Loader />
    if (error) return <h2>Ошибка загрузки данных</h2>

    let tasks = [...data];

    if (filter === "completed") {
        tasks = tasks.filter((task) => 
            task.completed);
    }

    if (filter === "active") {
        tasks = tasks.filter((task) => 
            !task.completed);
    }

    tasks = tasks.filter((task) => 
        task.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
        {tasks.map((task) => (
            <div key={task.id}  style={{borderBottom: "1px solid gray"}}>
                <h3>ID: {task.id}</h3>
                <p>{task.title}</p>
                <span>
                    {task.completed ? "Завершено" : "Активно"}
                </span>
            </div>
        ))}
    </div>
  )
}

export default TaskList