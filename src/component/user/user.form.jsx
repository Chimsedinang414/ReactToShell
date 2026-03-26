import { Input, Button, notification } from "antd";
import { useState } from "react";
// import axios from "axios";
import { createUserAPI } from "../../service/apiservice";

const UserForm =  () => {
  const [fullName, setFullName] = useState("anhquan");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");

  const handleCreateUser = async () => {
  const res = await   createUserAPI(fullName, email, password, phone);
    if(res.data){
  notification.success({
      message: "Create user successfully",
      description: `User ${fullName} has been created successfully!`,
    });
  console.log("Check data:", res);
  }
}
 
  return ( 
    <div className="user-form" style={{ margin: "30px 0" }}>
      <div style={{ display: "flex", gap: "15px", flexDirection: "column" }}>
        
        <div>
          <span>Fullname</span>
          <Input
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
        </div>

        <div>
          <span>Email</span>
          <Input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div>
          <span>Password</span>
          <Input.Password
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div>
          <span>Phone number</span>
          <Input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>

        <div>
          <Button type="primary" onClick={handleCreateUser}>
            Create User
          </Button>
        </div>

      </div>
    </div>
  );
};

export default UserForm;