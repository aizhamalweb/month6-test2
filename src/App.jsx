import { QueryClientProvider } from "@tanstack/react-query"
import { queryClient } from "./app/queryClient"
import TasksPage from "./pages/TasksPage"


function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TasksPage />
    </QueryClientProvider>
  )
}

export default App
