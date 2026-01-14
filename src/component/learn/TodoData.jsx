const TodoData =(props) => {
  // const {name, age, data} = props;
  console.log(">>>>Check props: ", props);
    return (
        <div className="todo-text">
          <div> My name is {props.name}</div>
      <div>Learning React</div>
      <div>Learning JavaScript</div>
      <div>
        {JSON.stringify(props.todoList)}
      </div>
        </div>
    );
}
export {TodoData};   