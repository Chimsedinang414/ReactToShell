
import './component/todo/todo.css'
import TodoNew from './component/learn/TodoNew.jsx';  
import { TodoData } from './component/learn/TodoData.jsx';
import reactLogo from './assets/react.svg';
import { useState } from 'react';


const App = () => {
  const [todoList, setTodoList] = useState([
    {id: 1, name : "Learn ReactJS"}, 
    {id: 2, name : "Learn JavaScript"},
    {id: 3, name : "Learn HTML/CSS"},
  ]);

   const name = "Quân";
   const age = 22;

   const data = {
    address : "Hà Nội",
    job : "Developer",
    country: "Vietnam",
    company: "Corp"
    
   }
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
  return (
    <div className="todo-container">
      <div className="todo-title">Todo List</div>
      <TodoNew addNewTodo={addNewTodo} />
      <TodoData
        name ={name}
        age = {age}
        data = {data}
        todoList ={todoList}
        
        />

      <div className="todo-image">
        <img src={reactLogo} alt='React Logo' />
      </div>
    </div>
  );
}

export default App
