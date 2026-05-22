import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createTask } from '../api/tasksApi';


const TaskForm = () => {
    const [title, setTitle] = useState("");
    const [completed, setCompleted] = useState(false);
    const queryClient = useQueryClient();
    const mutation = useMutation({
        mutationFn: createTask,
        onSuccess: () => {
            setTitle("");
            setCompleted(false);
            queryClient.invalidateQueries({ queryKey: ["tasks"] });
        }
    })
    const handleSubmit = (e) => {
        e.preventDefault();
        mutation.mutate({ title, completed });
    }
  return (
    <form onSubmit={handleSubmit}>
        <input style={{marginRight: "10px", padding: "5px", fontSize: "15px"}}
            value={title}
            placeholder="Название задачи"
            onChange={(e) => setTitle(e.target.value)}
        />
        <label style={{fontSize: "16px", color: "white"}}>
            ВЫПОЛНЕНО
            <input style={{marginRight: "10px"}}
                type="checkbox"
                checked={completed}
                onChange={(e) => setCompleted(e.target.checked)}
            />
        </label>
        <button type="submit">Добавить</button>
    </form>
  )
}

export default TaskForm