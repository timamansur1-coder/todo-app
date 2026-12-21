import { useState } from 'react'
import './App.css'
import TodoForm from './Components/todo-form/todo-form'
function App() {
  const [todos, setTodos ] = useState([
    {id:1,text:'Изучить реакт', complited : false},
    {id:2,text:'Написать код', complited : false}
  ])
  const [text, setText] = useState('')
  const addTodo = (text) => {
    const newTodo = {
      id : Date.now(),
      text,
      complited : false
    }
    setTodos([...todos, newTodo]);
  };
  const toggleTodo = (id)=>{
    setTodos(
      todos.map((todo) => (
        todo.id === id?{...todo,complited: !todo.complited} :todo // Исправлено: было done, теперь везде complited
      )),
    );
  };
  const deleteTodo = (id) =>{
    setTodos(todos.filter((todo) => todo.id !==id));
  };
  const doneCount = todos.filter((t)=>t.complited).length
  return (<>
  <div className='app'>
    <h1>список дел</h1>
    <p className='stats'> Выполнено: {doneCount} из {todos.length}</p> 
    <TodoForm onAdd={addTodo}/>
    {/* <ul>
    {todos.map((todo) => (
    <li key={todo.id} className={todo.complited ? 'done' : ''}>
      <span onClick={() => toggleTodo(todo.id)}>{todo.text}</span>
      <button onClick={() => deleteTodo(todo.id)}>✕</button>
    </li>
  ))}
</ul> */}
  </div>
  </>)
}
export default App
