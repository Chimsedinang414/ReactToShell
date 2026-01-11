const TodoNew = (props) => {
  console.log(">>> Check props in TodoNew: ", props);
  const {addNewTodo} = props;
  // addNewTodo("quan");
  const handleClick =() => {
    alert("Click me")
    
  }
  const handleOnchange = (event) => {
    console.log(">>> Check event: ", event.target.value);  
  }
  handleClick();
    return (
        <div className="todo-new"> 
        <input type="text" 
        onChange = {(event) => handleOnchange(event)}
        className="text-input"/>
      <button onClick={addNewTodo}>Add</button>
      </div>
    );
}

export default TodoNew;