import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client' 
import App from './App.jsx'
// import "antd/dist/reset.css";


import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import './styles/global.css';
import LoginPage from './pages/login.jsx';
import RegisterPage from './pages/register.jsx';
import ProfilePage from './pages/profile.jsx';
import UserPage from './pages/user.jsx';
import BookPage from './pages/book.jsx';   
import TodoApp from './component/TodoApp.jsx';
import ErrorPage from './pages/erro.jsx';


const router = createBrowserRouter([
  { 
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <TodoApp />
      },
      {
      path:"/book",
      element:<h1>Book Page</h1>,
      },
  {
     
    path:"/profile",
    element: <h1>Profile Page</h1>,
  },
  {
    path:"/user",
    element: <UserPage />,
  }
      
    ]
  },
  
  {
    path:"/login",
    element: <LoginPage />, 
  },
  {
    path:"/register",
    element: <RegisterPage />,
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
