import { Input, Button, message } from "antd";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    const URL_BACKEND = "http://localhost:8080/api/v1/auth/login";

    try {
      const res = await axios.post(URL_BACKEND, {
        email,
        password
      });

      const token = res.data.access_token;
      localStorage.setItem("access_token", token);

      message.success("Login thành công!");

      navigate("/");

    } catch (error) {
      message.error(
        error.response?.data?.message || "Login thất bại"
      );
    }
  };

  return (
    <div style={{
      maxWidth: "400px",
      margin: "50px auto",
      display: "flex",
      flexDirection: "column",
      gap: "15px"
    }}>
      
      <h2>Login</h2>

      <Input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <Input.Password
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <Button type="primary" onClick={handleLogin}>
        Login
      </Button>

    </div>
  );
};

export default LoginPage;