
import Header from './component/layout/header.jsx';
import  Footer from './component/layout/footer.jsx';
import { Outlet,Link } from 'react-router-dom';




const App = () => {
  
  return (
    <>
   
    <Header />
    <Outlet />
    <Footer/>
 </>
  );

}

export default App
