import React from "react";

const TodoNew = (props) => {
  // const valueInput = "Qunan";
  // useState hook
  const [valueInput,setValue] =React.useState("quan");// initial value is empty string
  const {addNewTodo} = props;
  // addNewTodo("quan");
  const handleClick =() => {
    // alert("Click me")
    addNewTodo(valueInput);
    console.log(">>check valueInput: ", valueInput);
    setValue("");// reset input field after click
    
  }
  const handleOnchange = (name) => {
    setValue(name.target.value);
    console.log(">>> handleOnchange: ", name.target.value);  
  }
    return (
        <div className="todo-new"> 
        <input type="text" 
        onChange = {(event) => {handleOnchange(event)}}
        value={valueInput}
        className="text-input"/>
      <button onClick={handleClick}>Add</button>
      </div>
    );
}

export default TodoNew;