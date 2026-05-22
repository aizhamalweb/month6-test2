import React from 'react'
import { useTaskStore } from '../store/taskStore'

const SearchInput = () => {
    const search = useTaskStore((state) => state.search)
    const setSearch = useTaskStore((state) => state.setSearch)
  return (
    <input style={{marginTop: "10px", marginRight: "10px", padding: "5px", fontSize: "15px"}}
        type="text"
        placeholder='Поиск...'
        value={search}
        onChange={(e) => setSearch(e.target.value)}
    />
  )
}

export default SearchInput;