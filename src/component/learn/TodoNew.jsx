import React from "react";

const TodoNew = (props) => {
  // const valueInput = "Qunan";
  // useState hook
  const [valueInput,setValue] =React.useState("quan");// initial value is empty string
  const {addNewTodo} = props;
  // addNewTodo("quan");
  const handleClick =() => {
    // alert("Click me")
    console.log(">>check valueInput: ", valueInput);
    
  }
  const handleOnchange = (name) => {
    setValue(name.target.value);
    console.log(">>> handleOnchange: ", name.target.value);  
  }
  handleClick();
    return (
        <div className="todo-new"> 
        <input type="text" 
        onChange = {(event) => {handleOnchange(event)}}
        className="text-input"/>
      <button onClick={addNewTodo}>Add</button>
      <div> Component = {valueInput}</div>
      </div>
    );
}

export default TodoNew;