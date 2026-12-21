import {useState} from 'react';

function TodoForm ({onAdd}){
    const [text,setText] = useState('')

    const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() === '') return;
    onAdd(text.trim());
    setText('');
  };
  return (
    <form className='add-form' onSubmit={handleSubmit}>
        <input type ='text' value={text} onChange={(e) => setText(e.target.value)} placeholder='Новая задача'/>
        <button type='submit'>Добавить</button>
    </form>
  );
};

export default TodoForm;