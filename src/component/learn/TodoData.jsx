import { Button } from "antd";

const TodoData =(props) => {
  // const {name, age, data} = props;
  const { todoList } = props;
  console.log(">>>>Check props: ", todoList);
    return (
        <div className="todo-text">
          {todoList.map((item, index) => {
            console.log(">>> check item: ", item,index);
          return (
            <div  key = {index} className="todo-item">
                <div> {item.name}</div>
                <Button type ="primary"> Delete </Button>
            </div>
          )
          
          })}

     
        </div>
    );
}
export {TodoData};   