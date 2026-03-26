import UserTable from "../component/user/user.table";
import UserForm from "../component/user/user.form";
const UserPage = () => {
  return (
    <div style={{ padding: "40px"}}>   

        <UserForm/>
        <UserTable />      
    </div>
  );
};

export default UserPage;
