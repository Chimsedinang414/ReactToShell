import { Button } from "antd";

const TodoData =(props) => {
  // const {name, age, data} = props;
  const { todoList, deleteTodo } = props;
  const handleClick = (id) => 
  {
    deleteTodo(id);
  }
  console.log(">>>>Check props: ", todoList);
    return (
        <div className="todo-text">
          {todoList.map((item, index) => {
            console.log(">>> check item: ", item,index);
          return (
            <div  key={item.id} className={"todo-item"}>
                <div> {item.name}</div>
                <Button 
                onClick = { () => handleClick(item.id)}
                style = {{ cursor : "pointer"}}> Delete </Button>
            </div>
          )
          
          })}

     
        </div>
    );
}
export {TodoData};   