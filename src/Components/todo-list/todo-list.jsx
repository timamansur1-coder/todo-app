
function TodoList ({todos , onToggle , onDelete}){
  return (
    <div>
    {todos.length === 0 ?(
        <p>Список дел пуст</p>
    ) : (
<ul>
{todos.map((todo) => {
    return (
    <li key={todo.id}>
        <label>
            <input type="checkbox" 
            checked={todo.complited}
            onChange ={()=>onToggle(todo.id)}
            />
            <span>{todo.text}</span>
        </label>
        <button onClick={()=>onDelete(todo.id)}>Х</button>
    </li>
    );
    })}
</ul>
)}
</div>
  );
};

export default TodoList;