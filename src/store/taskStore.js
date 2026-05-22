import { create } from 'zustand'

export const useTaskStore = create((set) => ({
    filter: "all",
    search: "",

    setFilter: (filter) => set({ filter }),
    setSearch: (search) => set({ search }),
}))
