import React from 'react'
import { useTaskStore } from '../store/taskStore'

const FilterButtons = () => {
    const setFilter = useTaskStore((state) => state.setFilter)
  return (
    <>
    <button style={{marginRight: "10px"}} onClick={() => setFilter("all")}>Все</button>
    <button style={{marginRight: "10px"}} onClick={() => setFilter("completed")}>Завершенные</button>
    <button style={{marginRight: "10px"}} onClick={() => setFilter("incompleted")}>Незавершенные</button>
    </>
  )
}

export default FilterButtons