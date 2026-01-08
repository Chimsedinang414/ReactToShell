
import './component/todo/todo.css'
import TodoNew from './component/learn/TodoNew.jsx';  
import { TodoData } from './component/learn/TodoData.jsx';
import reactLogo from './assets/react.svg';
function App() {

  
  return (
    <div className="todo-container">
      <div className="todo-title">Todo List</div>
      <TodoNew />
      <TodoData />
      <div className="todo-image">
        <img src={reactLogo} alt='React Logo' />
      </div>
    </div>
  );
}

export default App
