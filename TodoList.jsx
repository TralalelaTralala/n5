import TodoItem from "./TodoItem";

function TodoList({ tasks, deleteTask }) {

    return (
        <div>
            {tasks.map(task => (
                <TodoItem
                    key={task.id}
                    title={task.title}
                    onDelete={() => deleteTask(task.id)}
                />
            ))}
        </div>
    );
}

export default TodoList;