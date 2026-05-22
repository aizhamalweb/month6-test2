import axios from 'axios'
import React from 'react'

const api = axios.create({
    baseURL: "https://jsonplaceholder.typicode.com"
})

export const getTasks = async() => {
        const {data} = await api.get("/todos")
  return data.slice(0, 15)
}

export const createTask = async(task) => {
    const {data} = await api.post("/todos", task)
    return data
}
