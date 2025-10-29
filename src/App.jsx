
 import { useState } from 'react';
import './App.css';
 import Navbar from './components/navbar';
 import SideBar from './components/sidebar';
 import Dashbaord from './pages/dashboard';
 import Order from './pages/order';
 import FoodMenu from './pages/foodmenu';
import Login from './components/Login';

function App() {

   const [activePage,setActivePage] = useState(0);

   const pages = [
     <Dashbaord/>,
     <Order/>,
     <FoodMenu/>
   ];

  return (
    //  <div className="container">
    //    <Navbar/>
    //    <div className="content">
    //      <SideBar setActivePage={setActivePage}/>
    //      <div className="pages">
    //        {pages[activePage]}
    //      </div>
    //    </div>
    //  </div>
    <Login/>
  );
}

export default App;
