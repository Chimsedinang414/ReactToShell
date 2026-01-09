
import './component/todo/todo.css'
import TodoNew from './component/learn/TodoNew.jsx';  
import { TodoData } from './component/learn/TodoData.jsx';
import reactLogo from './assets/react.svg';


const App = () => {
   const name = "Quân";
   const age = 22;

   const data = {
    address : "Hà Nội",
    job : "Developer",
    country: "Vietnam",
    company: "Sioux Corp"
    
   }
  
  return (
    <div className="todo-container">
      <div className="todo-title">Todo List</div>
      <TodoNew />
      <TodoData
        name ={name}
        age = {age}
        data = {data}
        />

      <div className="todo-image">
        <img src={reactLogo} alt='React Logo' />
      </div>
    </div>
  );
}

export default App
