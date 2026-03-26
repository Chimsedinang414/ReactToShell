
import './todo/todo.css'
import TodoNew from './learn/TodoNew.jsx';  
import { TodoData } from './learn/TodoData.jsx';
import reactLogo from '../assets/react.svg';
import { useState } from 'react';


const TodoApp = () => {
    const [todoList, setTodoList] = useState([
    
  ]);

 
   const addNewTodo = (name) => {
    alert(`call me ${name}`);
    const newTodo = {
      id : randomIntFromInterval(1,1000), 
      name : name
    }
    setTodoList([...todoList, newTodo]);// khong dc push truc tiep 
    }
  
    const randomIntFromInterval = (min, max) => {
      // min and max included
      return Math.floor(Math.random() * (max - min + 1) + min)
    }

    const deleteTodo = (id) =>
    {
      const newTodo = todoList.filter((item) => item.id !== id);
      setTodoList(newTodo);
     console.log("Check id:", newTodo);  
    }

   return (  
       
    
<>
     <div className="todo-container"> 

      <div className="todo-title">Todo List</div>  
      <TodoNew addNewTodo={addNewTodo} /> 
      {todoList.length > 0 ? 
      <TodoData  
        todoList ={todoList}
        deleteTodo = {deleteTodo}
        />
        :
      <div className="todo-image">
        <img src={reactLogo} className='React Logo' />
      </div>
        }
    </div>
    </>
    )
}
export default TodoApp;