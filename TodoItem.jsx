function TodoItem({ title, onDelete }) {

    return (
        <div style={{
            border: "1px solid black",
            margin: "10px",
            padding: "10px"
        }}>

            <h3>{title}</h3>

            <button onClick={onDelete}>
                Delete
            </button>

        </div>
    );
}

export default TodoItem;