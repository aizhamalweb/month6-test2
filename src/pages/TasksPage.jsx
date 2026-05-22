import React from 'react'
import TaskForm from '../components/TaskForm'
import SearchInput from '../components/SearchInput'
import FilterButtons from '../components/FilterButtons'
import TaskList from '../components/TaskList'

const TasksPage = () => {
  return (
    <div>
        <h1>Задачи</h1>
        <TaskForm />
        <SearchInput />
        <FilterButtons />
        <TaskList />
    </div>
  )
}

export default TasksPage