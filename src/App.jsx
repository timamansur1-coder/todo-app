import { useState } from 'react'
import './App.css'
import TodoForm from './Components/todo-form/todo-form'
import TodoList from './Components/todo-list/todo-list'
function App() {
  const [todos, setTodos ] = useState([
    {id:1,text:'Изучить реакт', complited : false},
    {id:2,text:'Написать код', complited : false}
  ])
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
    <TodoForm onAdd = {addTodo}/>
    <p className='stats'> Выполнено: {doneCount} из {todos.length}</p> 
    <TodoList
      todos = {todos}
      onToggle = {toggleTodo}
      onDelete={deleteTodo}
    />
  </div>
  </>)
}
export default App
